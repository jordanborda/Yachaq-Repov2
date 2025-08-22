'use client'

import React, { useState } from 'react'
import { DocumentFile } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Upload, File, Trash2, CheckCircle, AlertCircle } from '@/lib/icons'
import { uploadFile, validateFileType, validateFileSize } from '@/lib/submission'

interface FilesStepProps {
  files: DocumentFile[]
  onUpdate: (files: DocumentFile[]) => void
}

export function FilesStep({ files, onUpdate }: FilesStepProps) {
  const [uploadingFiles, setUploadingFiles] = useState<string[]>([])
  const [dragActive, setDragActive] = useState(false)

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList) return

    const fileArray = Array.from(fileList)
    const validFiles = fileArray.filter(file => {
      const validType = validateFileType(file)
      const validSize = validateFileSize(file)
      return validType && validSize
    })

    for (const file of validFiles) {
      setUploadingFiles(prev => [...prev, file.name])
      
      try {
        const documentFile = await uploadFile(file)
        onUpdate([...files, documentFile])
      } catch (error) {
        console.error('Error uploading file:', error)
      } finally {
        setUploadingFiles(prev => prev.filter(name => name !== file.name))
      }
    }
  }

  const removeFile = (fileId: string) => {
    onUpdate(files.filter(file => file.id !== fileId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleFileUpload(e.dataTransfer.files)
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Subir Archivos</h3>
        <p className="text-muted-foreground">
          Sube el documento principal y archivos complementarios. Se permiten archivos PDF, DOC, XLS, PPT y ZIP hasta 100MB.
        </p>
      </div>

      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-colors ${
          dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
            <div>
              <h4 className="text-lg font-medium">Arrastra archivos aquí</h4>
              <p className="text-sm text-muted-foreground">o haz clic para seleccionar</p>
            </div>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.txt,.jpg,.jpeg,.png,.gif"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
              id="file-upload"
            />
            <Button asChild variant="outline">
              <label htmlFor="file-upload" className="cursor-pointer">
                Seleccionar Archivos
              </label>
            </Button>
            <p className="text-xs text-muted-foreground">
              Tipos permitidos: PDF, DOC, XLS, PPT, ZIP, TXT, IMG. Máximo 100MB por archivo.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {(files.length > 0 || uploadingFiles.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Archivos ({files.length})</CardTitle>
            <CardDescription>Lista de archivos subidos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Uploading files */}
            {uploadingFiles.map(fileName => (
              <div key={fileName} className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
                <div className="flex items-center space-x-3">
                  <File className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{fileName}</p>
                    <p className="text-sm text-muted-foreground">Subiendo...</p>
                  </div>
                </div>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              </div>
            ))}

            {/* Uploaded files */}
            {files.map(file => (
              <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <File className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium">{file.name}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{formatFileSize(file.size)}</span>
                      <span>{file.mimeType}</span>
                      <Badge variant="success" className="text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Subido
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(file.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Validation */}
      {files.length === 0 && uploadingFiles.length === 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800">
              Se requiere al menos un archivo para continuar
            </span>
          </div>
        </div>
      )}

      {files.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">
              {files.length} archivo{files.length !== 1 ? 's' : ''} subido{files.length !== 1 ? 's' : ''} correctamente
            </span>
          </div>
        </div>
      )}
    </div>
  )
}