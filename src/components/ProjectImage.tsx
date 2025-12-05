import React from 'react'
import Box from '@cloudscape-design/components/box'

interface ProjectImageProps {
  src: string
  alt: string
  fallback?: string
}

const ProjectImage: React.FC<ProjectImageProps> = ({ 
  src, 
  alt, 
  fallback = '/images/projects/placeholder.jpg' 
}) => {
  const [imageSrc, setImageSrc] = React.useState(src)
  const [hasError, setHasError] = React.useState(false)

  const handleError = () => {
    if (!hasError) {
      setHasError(true)
      setImageSrc(fallback)
    }
  }

  const handleLoad = () => {
    setHasError(false)
  }

  // 이미지가 없으면 플레이스홀더 박스 표시
  if (!src || hasError) {
    return (
      <Box 
        padding="xxl"
        textAlign="center"
        color="text-body-secondary"
        fontSize="body-s"
        variant="div"
        style={{
          backgroundColor: '#f2f3f3',
          border: '1px dashed #d1d5db',
          borderRadius: '8px',
          minHeight: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {alt || '프로젝트 이미지'}
      </Box>
    )
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      onError={handleError}
      onLoad={handleLoad}
      style={{
        width: '100%',
        height: '200px',
        objectFit: 'cover',
        borderRadius: '8px',
        border: '1px solid #e5e7eb'
      }}
    />
  )
}

export default ProjectImage