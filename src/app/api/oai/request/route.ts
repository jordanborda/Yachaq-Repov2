import { NextRequest } from 'next/server'
import { Document } from '@/types'
import { mockData } from '@/lib/mock-data'

const REPOSITORY_NAME = "Yachaq Institutional Repository"
const BASE_URL = process.env.NEXT_PUBLIC_OAI_BASE_URL || "http://localhost:3000/api/oai/request"
const ADMIN_EMAIL = process.env.NEXT_PUBLIC_OAI_ADMIN_EMAIL || "admin@yachaq.edu"
const EARLIEST_DATESTAMP = process.env.NEXT_PUBLIC_OAI_EARLIEST_DATESTAMP || "2024-01-01T00:00:00Z"

function createOAIResponse(content: string): Response {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<OAI-PMH xmlns="http://www.openarchives.org/OAI/2.0/"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/
         http://www.openarchives.org/OAI/2.0/OAI-PMH.xsd">
  <responseDate>${new Date().toISOString()}</responseDate>
  ${content}
</OAI-PMH>`
  
  return new Response(xml, {
    headers: {
      'Content-Type': 'text/xml; charset=utf-8',
    },
  })
}

function createErrorResponse(code: string, message: string): Response {
  return createOAIResponse(`
    <request>${BASE_URL}</request>
    <error code="${code}">${message}</error>
  `)
}

function identify(): string {
  return `
    <request verb="Identify">${BASE_URL}</request>
    <Identify>
      <repositoryName>${REPOSITORY_NAME}</repositoryName>
      <baseURL>${BASE_URL}</baseURL>
      <protocolVersion>2.0</protocolVersion>
      <adminEmail>${ADMIN_EMAIL}</adminEmail>
      <earliestDatestamp>${EARLIEST_DATESTAMP}</earliestDatestamp>
      <deletedRecord>no</deletedRecord>
      <granularity>YYYY-MM-DDThh:mm:ssZ</granularity>
      <description>
        <oai-identifier xmlns="http://www.openarchives.org/OAI/2.0/oai-identifier"
                       xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai-identifier
                       http://www.openarchives.org/OAI/2.0/oai-identifier.xsd">
          <scheme>oai</scheme>
          <repositoryIdentifier>yachaq.edu</repositoryIdentifier>
          <delimiter>:</delimiter>
          <sampleIdentifier>oai:yachaq.edu:123456/789</sampleIdentifier>
        </oai-identifier>
      </description>
    </Identify>
  `
}

function listMetadataFormats(): string {
  const formats = [
    {
      prefix: 'oai_dc',
      schema: 'http://www.openarchives.org/OAI/2.0/oai_dc.xsd',
      namespace: 'http://www.openarchives.org/OAI/2.0/oai_dc/'
    },
    {
      prefix: 'qdc',
      schema: 'http://dublincore.org/schemas/xmls/qdc/2008/02/11/qualifieddc.xsd',
      namespace: 'http://purl.org/dc/terms/'
    }
  ]
  
  const formatsXML = formats.map(f => `
    <metadataFormat>
      <metadataPrefix>${f.prefix}</metadataPrefix>
      <schema>${f.schema}</schema>
      <metadataNamespace>${f.namespace}</metadataNamespace>
    </metadataFormat>
  `).join('')
  
  return `
    <request verb="ListMetadataFormats">${BASE_URL}</request>
    <ListMetadataFormats>
      ${formatsXML}
    </ListMetadataFormats>
  `
}

function listSets(): string {
  const sets = mockData.collections.slice(0, 10).map(collection => `
    <set>
      <setSpec>col_${collection.handle.replace('/', '_')}</setSpec>
      <setName>${collection.name}</setName>
      <setDescription>
        <oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/"
                   xmlns:dc="http://purl.org/dc/elements/1.1/">
          <dc:description>${collection.description}</dc:description>
        </oai_dc:dc>
      </setDescription>
    </set>
  `).join('')
  
  return `
    <request verb="ListSets">${BASE_URL}</request>
    <ListSets>
      ${sets}
    </ListSets>
  `
}

function documentToOAIDC(doc: Document): string {
  return `
    <oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/"
               xmlns:dc="http://purl.org/dc/elements/1.1/"
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xsi:schemaLocation="http://www.openarchives.org/OAI/2.0/oai_dc/
               http://www.openarchives.org/OAI/2.0/oai_dc.xsd">
      <dc:title>${doc.title}</dc:title>
      ${doc.authors.map(a => `<dc:creator>${a.lastName}, ${a.firstName}</dc:creator>`).join('')}
      ${doc.keywords.map(k => `<dc:subject>${k}</dc:subject>`).join('')}
      <dc:description>${doc.abstract}</dc:description>
      <dc:date>${doc.publicationDate}</dc:date>
      <dc:type>${doc.type}</dc:type>
      <dc:identifier>${doc.uri}</dc:identifier>
      <dc:identifier>${doc.handle}</dc:identifier>
      <dc:language>${doc.language}</dc:language>
      <dc:rights>${doc.license.name}</dc:rights>
    </oai_dc:dc>
  `
}

function listIdentifiers(params: URLSearchParams): string {
  const metadataPrefix = params.get('metadataPrefix')
  const from = params.get('from')
  const until = params.get('until')
  // const set = params.get('set') // Future implementation for set filtering
  
  if (!metadataPrefix) {
    throw new Error('badArgument')
  }
  
  let documents = mockData.documents.filter(d => d.status === 'published')
  
  if (from) {
    const fromDate = new Date(from)
    documents = documents.filter(d => new Date(d.publicationDate) >= fromDate)
  }
  
  if (until) {
    const untilDate = new Date(until)
    documents = documents.filter(d => new Date(d.publicationDate) <= untilDate)
  }
  
  const identifiers = documents.slice(0, 20).map(doc => `
    <header>
      <identifier>oai:yachaq.edu:${doc.handle}</identifier>
      <datestamp>${new Date(doc.publicationDate).toISOString()}</datestamp>
      ${doc.collections.map(c => `<setSpec>col_${c.handle.replace('/', '_')}</setSpec>`).join('')}
    </header>
  `).join('')
  
  return `
    <request verb="ListIdentifiers" metadataPrefix="${metadataPrefix}">${BASE_URL}</request>
    <ListIdentifiers>
      ${identifiers}
    </ListIdentifiers>
  `
}

function listRecords(params: URLSearchParams): string {
  const metadataPrefix = params.get('metadataPrefix')
  const from = params.get('from')
  const until = params.get('until')
  // const set = params.get('set') // Future implementation for set filtering
  
  if (!metadataPrefix) {
    throw new Error('badArgument')
  }
  
  let documents = mockData.documents.filter(d => d.status === 'published')
  
  if (from) {
    const fromDate = new Date(from)
    documents = documents.filter(d => new Date(d.publicationDate) >= fromDate)
  }
  
  if (until) {
    const untilDate = new Date(until)
    documents = documents.filter(d => new Date(d.publicationDate) <= untilDate)
  }
  
  const records = documents.slice(0, 20).map(doc => `
    <record>
      <header>
        <identifier>oai:yachaq.edu:${doc.handle}</identifier>
        <datestamp>${new Date(doc.publicationDate).toISOString()}</datestamp>
        ${doc.collections.map(c => `<setSpec>col_${c.handle.replace('/', '_')}</setSpec>`).join('')}
      </header>
      <metadata>
        ${documentToOAIDC(doc)}
      </metadata>
    </record>
  `).join('')
  
  const resumptionToken = documents.length > 20 ? 
    `<resumptionToken completeListSize="${documents.length}" cursor="0">token_${Date.now()}</resumptionToken>` : ''
  
  return `
    <request verb="ListRecords" metadataPrefix="${metadataPrefix}">${BASE_URL}</request>
    <ListRecords>
      ${records}
      ${resumptionToken}
    </ListRecords>
  `
}

function getRecord(params: URLSearchParams): string {
  const identifier = params.get('identifier')
  const metadataPrefix = params.get('metadataPrefix')
  
  if (!identifier || !metadataPrefix) {
    throw new Error('badArgument')
  }
  
  const handle = identifier.replace('oai:yachaq.edu:', '')
  const document = mockData.documents.find(d => d.handle === handle)
  
  if (!document) {
    throw new Error('idDoesNotExist')
  }
  
  return `
    <request verb="GetRecord" identifier="${identifier}" metadataPrefix="${metadataPrefix}">${BASE_URL}</request>
    <GetRecord>
      <record>
        <header>
          <identifier>${identifier}</identifier>
          <datestamp>${new Date(document.publicationDate).toISOString()}</datestamp>
          ${document.collections.map(c => `<setSpec>col_${c.handle.replace('/', '_')}</setSpec>`).join('')}
        </header>
        <metadata>
          ${documentToOAIDC(document)}
        </metadata>
      </record>
    </GetRecord>
  `
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const verb = searchParams.get('verb')
  
  if (!verb) {
    return createErrorResponse('badVerb', 'Missing verb parameter')
  }
  
  try {
    let responseContent: string
    
    switch (verb) {
      case 'Identify':
        responseContent = identify()
        break
      case 'ListMetadataFormats':
        responseContent = listMetadataFormats()
        break
      case 'ListSets':
        responseContent = listSets()
        break
      case 'ListIdentifiers':
        responseContent = listIdentifiers(searchParams)
        break
      case 'ListRecords':
        responseContent = listRecords(searchParams)
        break
      case 'GetRecord':
        responseContent = getRecord(searchParams)
        break
      default:
        return createErrorResponse('badVerb', `Unknown verb: ${verb}`)
    }
    
    return createOAIResponse(responseContent)
  } catch (error: unknown) {
    const errorMessages: Record<string, string> = {
      'badArgument': 'The request includes illegal arguments or is missing required arguments',
      'badResumptionToken': 'The resumption token is invalid or expired',
      'badVerb': 'The verb argument is not a legal OAI-PMH verb',
      'cannotDisseminateFormat': 'The metadata format is not supported',
      'idDoesNotExist': 'The identifier does not exist',
      'noRecordsMatch': 'No records match the request criteria',
      'noMetadataFormats': 'No metadata formats available',
      'noSetHierarchy': 'This repository does not support sets'
    }
    
    const errorCode = error.message || 'badArgument'
    const errorMessage = errorMessages[errorCode] || 'An error occurred processing the request'
    
    return createErrorResponse(errorCode, errorMessage)
  }
}

export async function POST(request: NextRequest) {
  return GET(request)
}