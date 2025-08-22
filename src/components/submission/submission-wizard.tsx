'use client'

import React, { useState, useEffect } from 'react'
import { DocumentSubmission } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Upload, 
  FileText, 
  Users, 
  Settings,
  Eye,
  Send
} from '@/lib/icons'
import { 
  createSubmission, 
  updateSubmissionData, 
  getNextStep, 
  getPreviousStep, 
  getStepProgress,
  submitDocumentForReview,
  SubmissionData
} from '@/lib/submission'
import { getCurrentSession } from '@/lib/auth'

// Import step components
import { CollectionSelectionStep } from './steps/collection-selection-step'
import { BasicInfoStep } from './steps/basic-info-step'
import { AuthorsStep } from './steps/authors-step'
import { PublicationStep } from './steps/publication-step'
import { FilesStep } from './steps/files-step'
import { LicenseStep } from './steps/license-step'
import { MetadataStep } from './steps/metadata-step'
import { ReviewStep } from './steps/review-step'

interface SubmissionWizardProps {
  onComplete?: (documentId: string) => void
  onCancel?: () => void
}

export function SubmissionWizard({ onComplete, onCancel }: SubmissionWizardProps) {
  const [submission, setSubmission] = useState<DocumentSubmission | null>(null)
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const session = getCurrentSession()
    if (session.user) {
      const newSubmission = createSubmission(session.user)
      setSubmission(newSubmission)
    }
  }, [])

  if (!submission) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  const handleStepUpdate = (stepId: string, data: Partial<SubmissionData>) => {
    const updatedSubmission = updateSubmissionData(submission, stepId, data)
    setSubmission(updatedSubmission)
  }

  const handleNext = () => {
    const nextStepId = getNextStep(submission.currentStep)
    if (nextStepId) {
      setSubmission(prev => prev ? { ...prev, currentStep: nextStepId } : null)
    }
  }

  const handlePrevious = () => {
    const prevStepId = getPreviousStep(submission.currentStep)
    if (prevStepId) {
      setSubmission(prev => prev ? { ...prev, currentStep: prevStepId } : null)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setError('')

    try {
      const result = await submitDocumentForReview(submission)
      
      if (result.success && result.documentId) {
        onComplete?.(result.documentId)
      } else {
        setError(result.error || 'Error al enviar el documento')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error inesperado')
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentStepData = submission.steps.find(step => step.id === submission.currentStep)
  const currentStepIndex = submission.steps.findIndex(step => step.id === submission.currentStep)
  const progress = getStepProgress(submission)

  const canGoNext = currentStepData?.completed || !currentStepData?.required
  const canGoPrevious = currentStepIndex > 0
  const isLastStep = submission.currentStep === 'review'

  const getStepIcon = (stepId: string) => {
    switch (stepId) {
      case 'collection': return <FileText className="h-4 w-4" />
      case 'basic-info': return <FileText className="h-4 w-4" />
      case 'authors': return <Users className="h-4 w-4" />
      case 'publication': return <Settings className="h-4 w-4" />
      case 'files': return <Upload className="h-4 w-4" />
      case 'license': return <Settings className="h-4 w-4" />
      case 'metadata': return <Settings className="h-4 w-4" />
      case 'review': return <Eye className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const renderCurrentStep = () => {
    const data = submission.document as SubmissionData

    switch (submission.currentStep) {
      case 'collection':
        return (
          <CollectionSelectionStep
            selectedCollection={data.selectedCollection}
            onUpdate={(collection) => handleStepUpdate('collection', { selectedCollection: collection })}
          />
        )
      case 'basic-info':
        return (
          <BasicInfoStep
            data={{
              title: data.title,
              abstract: data.abstract,
              type: data.type,
              language: data.language,
              keywords: data.keywords
            }}
            onUpdate={(basicData) => handleStepUpdate('basic-info', basicData)}
          />
        )
      case 'authors':
        return (
          <AuthorsStep
            data={{
              authors: data.authors,
              advisors: data.advisors,
              contributors: data.contributors
            }}
            onUpdate={(authorsData) => handleStepUpdate('authors', authorsData)}
          />
        )
      case 'publication':
        return (
          <PublicationStep
            data={{
              publicationDate: data.publicationDate,
              publisher: data.publisher,
              isbn: data.isbn,
              doi: data.doi
            }}
            onUpdate={(pubData) => handleStepUpdate('publication', pubData)}
          />
        )
      case 'files':
        return (
          <FilesStep
            files={data.files || []}
            onUpdate={(files) => handleStepUpdate('files', { files })}
          />
        )
      case 'license':
        return (
          <LicenseStep
            data={{
              selectedLicense: data.selectedLicense,
              copyrightHolder: data.copyrightHolder,
              embargoDate: data.embargoDate,
              embargoReason: data.embargoReason
            }}
            onUpdate={(licenseData) => handleStepUpdate('license', licenseData)}
          />
        )
      case 'metadata':
        return (
          <MetadataStep
            data={{
              subjects: data.subjects,
              coverage: data.coverage,
              references: data.references,
              notes: data.notes
            }}
            onUpdate={(metaData) => handleStepUpdate('metadata', metaData)}
          />
        )
      case 'review':
        return (
          <ReviewStep
            submission={submission}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            error={error}
          />
        )
      default:
        return <div>Paso no encontrado</div>
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Envío de Documento</CardTitle>
              <CardDescription>
                Completa los siguientes pasos para enviar tu documento al repositorio
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-sm">
              {progress}% Completado
            </Badge>
          </div>
          <Progress value={progress} className="mt-4" />
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Steps Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pasos del Envío</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {submission.steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`flex items-center space-x-3 p-2 rounded-lg transition-colors ${
                    step.id === submission.currentStep
                      ? 'bg-primary/10 text-primary'
                      : step.completed
                      ? 'bg-green-50 text-green-700'
                      : 'text-muted-foreground hover:bg-muted/50'
                  }`}
                >
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step.completed
                      ? 'bg-green-500 text-white'
                      : step.id === submission.currentStep
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {step.completed ? <Check className="h-3 w-3" /> : index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{step.title}</p>
                    {step.required && !step.completed && (
                      <p className="text-xs text-muted-foreground">Requerido</p>
                    )}
                  </div>
                  {getStepIcon(step.id)}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Current Step */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {getStepIcon(submission.currentStep)}
                <span>{currentStepData?.title}</span>
                {currentStepData?.required && (
                  <Badge variant="destructive" className="text-xs">Requerido</Badge>
                )}
              </CardTitle>
              <CardDescription>{currentStepData?.description}</CardDescription>
            </CardHeader>
            <CardContent>
              {renderCurrentStep()}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={!canGoPrevious || isSubmitting}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Anterior
            </Button>

            <div className="flex space-x-2">
              <Button variant="outline" onClick={onCancel} disabled={isSubmitting}>
                Cancelar
              </Button>
              
              {isLastStep ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!canGoNext || isSubmitting}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Enviar para Revisión
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!canGoNext || isSubmitting}
                >
                  Siguiente
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}