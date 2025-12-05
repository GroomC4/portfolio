import React from 'react'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import Box from '@cloudscape-design/components/box'
import ColumnLayout from '@cloudscape-design/components/column-layout'
import ProgressBar from '@cloudscape-design/components/progress-bar'
import Cards from '@cloudscape-design/components/cards'

const About: React.FC = () => {
  const skills = [
    { name: 'JavaScript/TypeScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'AWS', level: 70 },
    { name: 'Docker', level: 65 }
  ]

  const timelineItems = [
    {
      id: '1',
      title: '컴퓨터공학과 졸업',
      period: '2021년 2월',
      description: 'OO대학교 컴퓨터공학과를 졸업했습니다. 데이터구조, 알고리즘, 소프트웨어공학 등을 학습했습니다.'
    },
    {
      id: '2',
      title: '첫 번째 직장 - DEF Startup',
      period: '2021년 3월 - 2022년 2월',
      description: '스타트업에서 풀스택 개발자로 첫 커리어를 시작했습니다. 웹 애플리케이션 개발의 전 과정을 경험할 수 있었습니다.'
    },
    {
      id: '3',
      title: '현재 직장 - ABC Tech',
      period: '2022년 3월 - 현재',
      description: '대기업에서 프론트엔드 전문 개발자로 성장하고 있습니다. AWS 클라우드 서비스와 모던 프론트엔드 기술에 집중하고 있습니다.'
    },
    {
      id: '4',
      title: '목표 - 시니어 개발자',
      period: '2024년 목표',
      description: '기술적 전문성을 바탕으로 팀을 이끌 수 있는 시니어 개발자가 되는 것이 목표입니다. 오픈소스 기여와 기술 블로그 작성도 계획하고 있습니다.'
    }
  ]

  return (
    <SpaceBetween size="l">
      <Container
        header={
          <Header
            variant="h1"
            description="개발자로서의 여정과 목표를 소개합니다"
          >
            About Me
          </Header>
        }
      >
        <SpaceBetween size="l">
          <ColumnLayout columns={2} variant="text-grid">
            <div>
              <Box variant="h3">개발자가 된 이유</Box>
              <Box variant="p">
                문제를 해결하고 새로운 것을 만들어내는 과정에서 큰 즐거움을 느낍니다.
                특히 사용자가 편리하게 사용할 수 있는 인터페이스를 만들 때 보람을 느낍니다.
              </Box>
            </div>
            <div>
              <Box variant="h3">개발 철학</Box>
              <Box variant="p">
                "사용자 중심의 개발"을 지향합니다. 
                단순히 동작하는 코드가 아니라, 유지보수가 쉽고 확장 가능한 코드를 작성하려고 노력합니다.
              </Box>
            </div>
          </ColumnLayout>

          <div>
            <Box variant="h3">관심 분야</Box>
            <Box variant="p">
              클라우드 네이티브 애플리케이션 개발, 프론트엔드 성능 최적화, 
              사용자 경험(UX) 개선에 특히 관심이 많습니다.
              최근에는 AI/ML 서비스와의 통합에도 흥미를 가지고 있습니다.
            </Box>
          </div>
        </SpaceBetween>
      </Container>

      <Container
        header={<Header variant="h2">기술 스킬</Header>}
      >
        <SpaceBetween size="s">
          {skills.map((skill, index) => (
            <div key={index}>
              <Box variant="awsui-key-label">{skill.name}</Box>
              <ProgressBar
                value={skill.level}
                additionalInfo={`${skill.level}%`}
                description={`${skill.name} 숙련도`}
              />
            </div>
          ))}
        </SpaceBetween>
      </Container>

      <Container
        header={<Header variant="h2">커리어 타임라인</Header>}
      >
        <Cards
          cardDefinition={{
            header: item => (
              <Box variant="h4">{item.title}</Box>
            ),
            sections: [
              {
                header: '기간',
                content: item => (
                  <Box variant="small" color="text-body-secondary">
                    {item.period}
                  </Box>
                )
              },
              {
                content: item => (
                  <Box variant="p">{item.description}</Box>
                )
              }
            ]
          }}
          items={timelineItems}
          cardsPerRow={[
            { cards: 1 },
            { minWidth: 600, cards: 2 }
          ]}
        />
      </Container>

      <Container
        header={<Header variant="h2">취미 & 관심사</Header>}
      >
        <ColumnLayout columns={2} variant="text-grid">
          <div>
            <Box variant="h4">기술 관련</Box>
            <ul>
              <li>오픈소스 프로젝트 기여</li>
              <li>기술 컨퍼런스 참석</li>
              <li>개발 블로그 작성</li>
              <li>새로운 프레임워크 학습</li>
            </ul>
          </div>
          <div>
            <Box variant="h4">일상</Box>
            <ul>
              <li>독서 (주로 기술서적)</li>
              <li>사진 촬영</li>
              <li>등산</li>
              <li>요리</li>
            </ul>
          </div>
        </ColumnLayout>
      </Container>
    </SpaceBetween>
  )
}

export default About