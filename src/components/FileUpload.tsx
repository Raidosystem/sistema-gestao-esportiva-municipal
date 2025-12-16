import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadSimple, FileImage, X, Check } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface FileUploadProps {
  onUpload: (file: File, dataUrl: string) => void
  accept?: Record<string, string[]>
  maxSize?: number
  currentFile?: string
  label?: string
}

export function FileUpload({ 
  onUpload, 
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
  maxSize = 5242880, // 5MB
  currentFile,
  label = 'Upload de Arquivo'
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState<string | null>(currentFile || null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      setUploading(true)
      setProgress(0)

      const reader = new FileReader()
      
      // Simular progresso de upload
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 100)

      reader.onload = () => {
        clearInterval(interval)
        setProgress(100)
        const dataUrl = reader.result as string
        setPreview(dataUrl)
        
        setTimeout(() => {
          onUpload(file, dataUrl)
          setUploading(false)
          setProgress(0)
        }, 300)
      }

      reader.readAsDataURL(file)
    }
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
  })

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPreview(null)
    onUpload(null as any, '')
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
          isDragActive 
            ? 'border-primary bg-primary/5' 
            : preview
            ? 'border-green-500 bg-green-50 dark:bg-green-950'
            : 'border-muted-foreground/25 hover:border-primary hover:bg-accent/50'
        }`}
      >
        <input {...getInputProps()} />
        
        {preview ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center">
              {preview.startsWith('data:image') ? (
                <img 
                  src={preview} 
                  alt="Preview" 
                  className="max-h-32 rounded-lg object-contain"
                />
              ) : (
                <FileImage size={64} className="text-green-600" />
              )}
            </div>
            <div className="flex items-center justify-center gap-2 text-green-600 font-medium">
              <Check size={20} weight="bold" />
              <span>Arquivo carregado</span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={clearFile}
              className="mx-auto"
            >
              <X size={16} className="mr-1" />
              Remover
            </Button>
          </div>
        ) : uploading ? (
          <div className="space-y-3">
            <UploadSimple size={48} className="mx-auto text-primary animate-pulse" />
            <div className="space-y-1">
              <p className="font-medium">Enviando arquivo...</p>
              <Progress value={progress} className="w-full" />
              <p className="text-xs text-muted-foreground">{progress}%</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <UploadSimple size={48} className="mx-auto text-muted-foreground" />
            {isDragActive ? (
              <p className="font-medium text-primary">Solte o arquivo aqui...</p>
            ) : (
              <div>
                <p className="font-medium">Arraste um arquivo ou clique para selecionar</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Tamanho máximo: {(maxSize / 1024 / 1024).toFixed(0)}MB
                </p>
                <p className="text-xs text-muted-foreground">
                  Formatos aceitos: {Object.values(accept).flat().join(', ')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {fileRejections.length > 0 && (
        <div className="text-sm text-destructive">
          {fileRejections[0].errors.map((error) => (
            <p key={error.code}>
              {error.code === 'file-too-large' 
                ? `Arquivo muito grande. Máximo: ${(maxSize / 1024 / 1024).toFixed(0)}MB`
                : error.code === 'file-invalid-type'
                ? 'Formato de arquivo não suportado'
                : error.message}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
