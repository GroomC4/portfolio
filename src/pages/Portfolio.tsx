import React from 'react'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Box from '@cloudscape-design/components/box'
import ColumnLayout from '@cloudscape-design/components/column-layout'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import Badge from '@cloudscape-design/components/badge'
import Button from '@cloudscape-design/components/button'
import profileData from '../data/profile.json'

const Portfolio: React.FC = () => {
  return (
    <SpaceBetween size="l">
      <Container
        header={
          <Header
            variant="h1"
            description={profileData.title}
            actions={
              <Button variant="primary" href="/contact">
                Contact Me
              </Button>
            }
          >
            {profileData.name}
          </Header>
        }
      >
        <ColumnLayout columns={2} variant="text-grid">
          <div>
            <Box variant="h3">소개</Box>
            <Box variant="p">
              {profileData.description}
            </Box>
          </div>
          <div>
            <Box variant="h3">현재 상태</Box>
            <SpaceBetween size="s">
              {profileData.status.map((status, index) => (
                <StatusIndicator 
                  key={index} 
                  type={status.type as 'success' | 'info' | 'warning' | 'error' | 'stopped' | 'pending' | 'in-progress' | 'loading'}
                >
                  {status.text}
                </StatusIndicator>
              ))}
            </SpaceBetween>
          </div>
        </ColumnLayout>
      </Container>

      <Container
        header={<Header variant="h2">핵심 기술</Header>}
      >
        <ColumnLayout columns={3} variant="text-grid">
          <div>
            <Box variant="h4">Frontend</Box>
            <SpaceBetween size="xs" direction="horizontal">
              {profileData.skills.frontend.map((skill, index) => (
                <Badge key={index}>{skill}</Badge>
              ))}
            </SpaceBetween>
          </div>
          <div>
            <Box variant="h4">Backend</Box>
            <SpaceBetween size="xs" direction="horizontal">
              {profileData.skills.backend.map((skill, index) => (
                <Badge key={index}>{skill}</Badge>
              ))}
            </SpaceBetween>
          </div>
          <div>
            <Box variant="h4">Cloud & DevOps</Box>
            <SpaceBetween size="xs" direction="horizontal">
              {profileData.skills.cloud.map((skill, index) => (
                <Badge key={index}>{skill}</Badge>
              ))}
            </SpaceBetween>
          </div>
        </ColumnLayout>
      </Container>

      <Container
        header={<Header variant="h2">경험</Header>}
      >
        <SpaceBetween size="m">
          <Box>
            <Box variant="h4">ABC Tech - 프론트엔드 개발자 (2022 - 현재)</Box>
            <Box variant="p">
              React 기반 대시보드 개발 및 사용자 경험 개선 업무를 담당했습니다.
              AWS Cloudscape Design System을 활용하여 일관된 UI/UX를 구현했습니다.
            </Box>
          </Box>
          <Box>
            <Box variant="h4">DEF Startup - 풀스택 개발자 (2021 - 2022)</Box>
            <Box variant="p">
              스타트업에서 웹 애플리케이션의 전체 개발 스택을 담당했습니다.
              Node.js, React, MongoDB를 사용하여 MVP를 성공적으로 출시했습니다.
            </Box>
          </Box>
        </SpaceBetween>
      </Container>
    </SpaceBetween>
  )
}

export default Portfolio