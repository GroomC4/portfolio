# AWS Cloudscape Portfolio

AWS Cloudscape Design System을 활용한 개발자 포트폴리오 웹사이트입니다. 코드를 수정하지 않고도 JSON 파일만 편집해서 쉽게 커스터마이징할 수 있습니다!

## ✨ 주요 기능

- **📱 반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **🎨 AWS UI 스타일**: 전문적이고 깔끔한 디자인
- **⚙️ 쉬운 커스터마이징**: JSON 파일만 수정하면 됨
- **🖼️ 이미지 지원**: 프로필 사진, 프로젝트 스크린샷 추가 가능
- **🚀 빠른 배포**: Vercel, Netlify 원클릭 배포

### 페이지 구성
- **Portfolio**: 개발자 소개 및 핵심 기술
- **Projects**: 프로젝트 포트폴리오 (이미지, 링크 포함)
- **About**: 상세한 경력, 기술 스킬, 타임라인
- **Contact**: 연락처 정보 및 소셜 미디어

## 🚀 빠른 시작

### 1. 설치 및 실행
```bash
# 저장소 클론
git clone <your-repo-url>
cd portfolio

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 http://localhost:8080 접속
```

### 2. 내 정보로 변경하기 (5분 완성!)

**개인 정보 수정**
```bash
# src/data/profile.json 파일 열고 수정
{
  "name": "당신의 이름",
  "title": "당신의 직책",
  "description": "자기소개...",
  "contact": {
    "email": "your-email@example.com",
    // ... 연락처 정보
  }
}
```

**프로젝트 추가**
```bash
# src/data/projects.json 파일 열고 수정
[
  {
    "title": "내 프로젝트",
    "description": "프로젝트 설명...",
    "technologies": ["React", "Node.js"],
    "githubUrl": "https://github.com/your-username/your-project"
  }
]
```

**저장하면 자동으로 브라우저에 반영됩니다!** 🎉

## 🛠 기술 스택

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite (⚡ 빠른 개발 서버)
- **UI Framework**: AWS Cloudscape Design System
- **Routing**: React Router DOM
- **Styling**: AWS Global Styles

## 📁 프로젝트 구조

```
├── src/
│   ├── data/              # 📝 설정 파일들 (여기만 수정하면 됨!)
│   │   ├── profile.json   # 👤 개인정보, 연락처
│   │   ├── projects.json  # 📁 프로젝트 목록
│   │   ├── experience.json # 💼 경력사항
│   │   └── skills.json    # 🛠 기술 스킬
│   ├── pages/             # 🖼 페이지 컴포넌트들
│   └── components/        # 🧩 재사용 컴포넌트
└── public/
    └── images/            # 🖼️ 이미지 파일들
        ├── profile/       # 프로필 사진
        └── projects/      # 프로젝트 스크린샷
```

## ✏️ 커스터마이징 가이드

### 기본 설정 파일들

| 파일 | 설명 | 수정 내용 |
|------|------|-----------|
| `profile.json` | 개인정보 | 이름, 소개, 연락처, 기술스택 |
| `projects.json` | 프로젝트 | 프로젝트 목록, 링크, 이미지 |
| `experience.json` | 경력 | 학력, 경력, 목표 |
| `skills.json` | 스킬 | 기술별 숙련도 (0-100) |

### 이미지 추가하기

1. **프로필 사진**: `public/images/profile/`에 이미지 업로드
2. **프로젝트 스크린샷**: `public/images/projects/`에 이미지 업로드
3. JSON 파일에서 이미지 경로 수정

### 예시: 새 프로젝트 추가
```json
{
  "id": "my-new-project",
  "title": "내 새로운 프로젝트",
  "description": "이 프로젝트는...",
  "image": "/images/projects/my-project.jpg",
  "technologies": ["React", "TypeScript"],
  "githubUrl": "https://github.com/username/project",
  "status": "completed"
}
```

**자세한 커스터마이징 방법은 [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)를 참고하세요!**

## 🌐 배포하기

### Vercel (추천 ⭐)
```bash
# 1. GitHub에 푸시
git add .
git commit -m "포트폴리오 완성"
git push

# 2. vercel.com에서 GitHub 연동 → 자동 배포
```

### Netlify
```bash
# 빌드 후 배포
npm run build
# dist 폴더를 netlify.com에 드래그&드롭
```

### GitHub Pages
```bash
npm run build
# dist 폴더 내용을 gh-pages 브랜치에 푸시
```

## 🎯 사용법 요약

1. **설치**: `npm install` → `npm run dev`
2. **커스터마이징**: `src/data/` 폴더의 JSON 파일들 수정
3. **이미지 추가**: `public/images/` 폴더에 이미지 업로드
4. **배포**: GitHub에 푸시 후 Vercel/Netlify 연동

## 🔧 개발 명령어

```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
npm run lint     # 코드 린팅
```

## ❗ 주의사항

- JSON 파일 수정 시 문법 오류 주의 (마지막 콤마 제거)
- 이미지 경로는 `/images/`로 시작
- 각 항목의 `id`는 고유해야 함

## 🆘 문제 해결

**페이지가 안 보일 때:**
1. 브라우저 개발자 도구(F12) 콘솔 확인
2. JSON 문법 검사 ([jsonlint.com](https://jsonlint.com))
3. 이미지 파일 경로 확인

## 📞 도움 & 문의

- 📚 [상세 커스터마이징 가이드](./CUSTOMIZATION_GUIDE.md)
- 🐛 [이슈 제보](https://github.com/your-username/portfolio/issues)
- 💬 [AWS Cloudscape 문서](https://cloudscape.design)

---

