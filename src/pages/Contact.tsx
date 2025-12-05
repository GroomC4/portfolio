import React, { useState } from 'react'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Box from '@cloudscape-design/components/box'
import ColumnLayout from '@cloudscape-design/components/column-layout'
import Form from '@cloudscape-design/components/form'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import Textarea from '@cloudscape-design/components/textarea'
import Button from '@cloudscape-design/components/button'
import Link from '@cloudscape-design/components/link'
import Alert from '@cloudscape-design/components/alert'
import { Icon } from '@cloudscape-design/components'

const Contact: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    
    // 실제 구현에서는 여기서 이메일 전송 API를 호출합니다
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setName('')
      setEmail('')
      setMessage('')
    }, 2000)
  }

  const contactInfo = [
    {
      icon: 'envelope',
      label: 'Email',
      value: 'kim.developer@example.com',
      link: 'mailto:kim.developer@example.com'
    },
    {
      icon: 'phone',
      label: 'Phone',
      value: '+82 10-1234-5678',
      link: 'tel:+821012345678'
    },
    {
      icon: 'location',
      label: 'Location',
      value: '서울, 대한민국'
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/kim-developer',
      link: 'https://linkedin.com/in/kim-developer'
    }
  ]

  return (
    <SpaceBetween size="l">
      <Container
        header={
          <Header
            variant="h1"
            description="언제든지 연락주세요! 함께 일할 기회를 기대합니다."
          >
            연락하기
          </Header>
        }
      >
        {submitSuccess && (
          <Alert
            type="success"
            dismissible
            onDismiss={() => setSubmitSuccess(false)}
            header="메시지가 전송되었습니다!"
          >
            빠른 시일 내에 답변드리겠습니다. 감사합니다!
          </Alert>
        )}
        
        <ColumnLayout columns={2} variant="text-grid">
          <div>
            <Box variant="h3">연락처 정보</Box>
            <SpaceBetween size="s">
              {contactInfo.map((info, index) => (
                <div key={index}>
                  <Box variant="small" color="text-body-secondary">
                    {info.label}
                  </Box>
                  {info.link ? (
                    <Link href={info.link} external={info.link.startsWith('http')}>
                      {info.value}
                    </Link>
                  ) : (
                    <Box>{info.value}</Box>
                  )}
                </div>
              ))}
            </SpaceBetween>
          </div>

          <div>
            <Box variant="h3">메시지 보내기</Box>
            <Form
              actions={
                <SpaceBetween direction="horizontal" size="xs">
                  <Button 
                    variant="primary" 
                    loading={isSubmitting}
                    onClick={handleSubmit}
                  >
                    메시지 전송
                  </Button>
                </SpaceBetween>
              }
            >
              <SpaceBetween size="s">
                <FormField label="이름" stretch>
                  <Input
                    value={name}
                    onChange={({ detail }) => setName(detail.value)}
                    placeholder="이름을 입력하세요"
                  />
                </FormField>
                
                <FormField label="이메일" stretch>
                  <Input
                    value={email}
                    onChange={({ detail }) => setEmail(detail.value)}
                    type="email"
                    placeholder="이메일 주소를 입력하세요"
                  />
                </FormField>
                
                <FormField label="메시지" stretch>
                  <Textarea
                    value={message}
                    onChange={({ detail }) => setMessage(detail.value)}
                    rows={6}
                    placeholder="메시지를 입력하세요"
                  />
                </FormField>
              </SpaceBetween>
            </Form>
          </div>
        </ColumnLayout>
      </Container>

      <Container
        header={<Header variant="h2">소셜 미디어</Header>}
      >
        <ColumnLayout columns={4} variant="text-grid">
          <div>
            <Box variant="h4">GitHub</Box>
            <Link href="https://github.com/kim-developer" external>
              @kim-developer
            </Link>
          </div>
          <div>
            <Box variant="h4">LinkedIn</Box>
            <Link href="https://linkedin.com/in/kim-developer" external>
              Kim Developer
            </Link>
          </div>
          <div>
            <Box variant="h4">Blog</Box>
            <Link href="https://kim-developer.blog" external>
              기술 블로그
            </Link>
          </div>
          <div>
            <Box variant="h4">Twitter</Box>
            <Link href="https://twitter.com/kim_developer" external>
              @kim_developer
            </Link>
          </div>
        </ColumnLayout>
      </Container>

      <Container
        header={<Header variant="h2">협업 관련</Header>}
      >
        <ColumnLayout columns={2} variant="text-grid">
          <div>
            <Box variant="h4">관심있는 프로젝트</Box>
            <ul>
              <li>오픈소스 프로젝트</li>
              <li>스타트업 MVP 개발</li>
              <li>기업 내부 도구 개발</li>
              <li>클라우드 마이그레이션 프로젝트</li>
            </ul>
          </div>
          <div>
            <Box variant="h4">가능한 협업 형태</Box>
            <ul>
              <li>정규직 / 계약직</li>
              <li>프리랜서 프로젝트</li>
              <li>파트타임 컨설팅</li>
              <li>멘토링</li>
            </ul>
          </div>
        </ColumnLayout>
      </Container>
    </SpaceBetween>
  )
}

export default Contact