import React from 'react'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Box from '@cloudscape-design/components/box'
import Cards from '@cloudscape-design/components/cards'
import Badge from '@cloudscape-design/components/badge'
import Link from '@cloudscape-design/components/link'
import Button from '@cloudscape-design/components/button'
import ProjectImage from '../components/ProjectImage'
import projectsData from '../data/projects.json'

interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  githubUrl: string
  demoUrl?: string
  status: 'completed' | 'in-progress' | 'planned'
}

const Projects: React.FC = () => {
  const projects: Project[] = projectsData

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return <Badge color="green">완료</Badge>
      case 'in-progress':
        return <Badge color="blue">진행중</Badge>
      case 'planned':
        return <Badge color="grey">예정</Badge>
      default:
        return null
    }
  }

  return (
    <SpaceBetween size="l">
      <Container
        header={
          <Header
            variant="h1"
            description="개발한 프로젝트들을 확인하실 수 있습니다"
          >
            프로젝트 포트폴리오
          </Header>
        }
      >
        <Cards
          cardDefinition={{
            header: item => (
              <SpaceBetween size="xs" direction="horizontal">
                <Box variant="h3">{item.title}</Box>
                {getStatusBadge(item.status)}
              </SpaceBetween>
            ),
            sections: [
              {
                content: item => (
                  <ProjectImage 
                    src={item.image} 
                    alt={item.title}
                  />
                )
              },
              {
                content: item => (
                  <Box variant="p">{item.description}</Box>
                )
              },
              {
                header: '사용 기술',
                content: item => (
                  <SpaceBetween size="xs" direction="horizontal">
                    {item.technologies.map((tech, index) => (
                      <Badge key={index}>{tech}</Badge>
                    ))}
                  </SpaceBetween>
                )
              },
              {
                content: item => (
                  <SpaceBetween size="s" direction="horizontal">
                    <Link href={item.githubUrl} external>
                      GitHub
                    </Link>
                    {item.demoUrl && (
                      <Link href={item.demoUrl} external>
                        Live Demo
                      </Link>
                    )}
                  </SpaceBetween>
                )
              }
            ]
          }}
          items={projects}
          loadingText="프로젝트를 불러오는 중..."
          empty={
            <Box textAlign="center">
              <Box variant="strong">프로젝트가 없습니다</Box>
              <Box variant="p">아직 표시할 프로젝트가 없습니다.</Box>
            </Box>
          }
          cardsPerRow={[
            { cards: 1 },
            { minWidth: 500, cards: 2 }
          ]}
        />
      </Container>
    </SpaceBetween>
  )
}

export default Projects