// FrameFocus live news source configuration + GitHub Pages compatible RSS adapter
// GitHub Pages는 서버가 없는 정적 호스팅이므로, 브라우저에서 Google News RSS를 읽고
// 언론사 그룹별로 기사 제목/요약문을 휴리스틱 분석합니다.

window.PRESS_GROUPS = {
  conservative: {
    label: '시장친화 / 보수',
    biasKo: '시장친화·보수',
    frameHint: '시장 영향, 성장, 기업 부담, 정책 효율성',
    sources: [
      { press: '매일경제', domain: 'mk.co.kr' },
      { press: '조선일보', domain: 'chosun.com' },
      { press: '한국경제', domain: 'hankyung.com' },
      { press: '중앙일보', domain: 'joongang.co.kr' }
    ]
  },
  progressive: {
    label: '노동·사회 / 진보',
    biasKo: '노동·사회·진보',
    frameHint: '노동권, 사회적 약자, 분배, 공공성',
    sources: [
      { press: '한겨레', domain: 'hani.co.kr' },
      { press: '경향신문', domain: 'khan.co.kr' },
      { press: '오마이뉴스', domain: 'ohmynews.com' },
      { press: '프레시안', domain: 'pressian.com' }
    ]
  },
  neutral: {
    label: '객관분석 / 중립',
    biasKo: '객관분석·중립',
    frameHint: '사실 전달, 정책 절차, 통계, 양측 입장',
    sources: [
      { press: '연합뉴스', domain: 'yna.co.kr' },
      { press: '한국일보', domain: 'hankookilbo.com' },
      { press: '뉴시스', domain: 'newsis.com' },
      { press: '뉴스1', domain: 'news1.kr' }
    ]
  }
};

window.ISSUE_DATA = [
  {
    id: 'sample-live-guide',
    title: '실시간 기사 연동 준비 완료',
    category: 'society',
    date: new Date().toISOString().slice(0, 10),
    summaryText: '상단 검색창에 이슈 키워드를 입력한 뒤 “실시간 기사 불러오기”를 누르면 언론사 그룹별 최신 기사와 프레임 분석이 자동 생성됩니다.',
    articles: [
      {
        id: 'sample-conservative',
        bias: 'conservative',
        biasKo: '시장친화·보수',
        press: '매일경제·조선일보 등',
        title: '시장친화 / 보수 그룹 기사 자동 분석 대기',
        date: new Date().toISOString().slice(0, 10),
        url: '#',
        keywords: ['시장 영향', '성장', '기업 부담'],
        summary: ['매일경제, 조선일보, 한국경제, 중앙일보 등의 기사를 검색합니다.', '정책의 경제적 효과와 시장 반응을 중심으로 프레임을 추출합니다.', '검색 결과가 있으면 실제 기사 링크와 요약이 표시됩니다.'],
        highlighted_sentence: '시장친화·보수 언론의 기사 제목과 요약문에서 성장·규제·기업 부담 프레임을 탐지합니다.',
        content: '검색어를 입력하고 실시간 기사 불러오기를 실행하면 이 영역이 실제 기사 기반 분석으로 교체됩니다.'
      },
      {
        id: 'sample-progressive',
        bias: 'progressive',
        biasKo: '노동·사회·진보',
        press: '한겨레·경향신문 등',
        title: '노동·사회 / 진보 그룹 기사 자동 분석 대기',
        date: new Date().toISOString().slice(0, 10),
        url: '#',
        keywords: ['노동권', '불평등', '공공성'],
        summary: ['한겨레, 경향신문, 오마이뉴스, 프레시안 등의 기사를 검색합니다.', '노동권, 사회적 약자, 공공성, 분배 관점을 중심으로 분석합니다.', '검색 결과가 있으면 실제 기사 링크와 요약이 표시됩니다.'],
        highlighted_sentence: '노동·사회 언론의 기사 제목과 요약문에서 권리·불평등·공공성 프레임을 탐지합니다.',
        content: '검색어를 입력하고 실시간 기사 불러오기를 실행하면 이 영역이 실제 기사 기반 분석으로 교체됩니다.'
      },
      {
        id: 'sample-neutral',
        bias: 'neutral',
        biasKo: '객관분석·중립',
        press: '연합뉴스·한국일보 등',
        title: '객관분석 / 중립 그룹 기사 자동 분석 대기',
        date: new Date().toISOString().slice(0, 10),
        url: '#',
        keywords: ['사실관계', '통계', '절차'],
        summary: ['연합뉴스, 한국일보, 뉴시스, 뉴스1 등의 기사를 검색합니다.', '사실 전달, 수치, 절차, 복수 입장을 중심으로 분석합니다.', '검색 결과가 있으면 실제 기사 링크와 요약이 표시됩니다.'],
        highlighted_sentence: '중립 성향 기사에서 사실관계·수치·절차 중심 프레임을 탐지합니다.',
        content: '검색어를 입력하고 실시간 기사 불러오기를 실행하면 이 영역이 실제 기사 기반 분석으로 교체됩니다.'
      }
    ]
  }
];

const CATEGORY_KEYWORDS = {
  politics: ['대통령', '국회', '정당', '선거', '정부', '외교', '여야', '장관', '개헌'],
  economy: ['경제', '금리', '주가', '부동산', '기업', '세금', '예산', '물가', '투자', '규제'],
  society: ['노동', '교육', '의료', '복지', '사건', '사회', '노조', '청년', '안전'],
  culture: ['문화', '영화', '음악', '공연', '콘텐츠', '관광', '스포츠'],
  science: ['AI', '인공지능', '반도체', '과학', '기술', '플랫폼', '데이터', '우주']
};

function inferCategory(text) {
  const haystack = text || '';
  for (const [category, words] of Object.entries(CATEGORY_KEYWORDS)) {
    if (words.some(word => haystack.includes(word))) return category;
  }
  return 'society';
}

function stripHtml(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  return div.textContent.replace(/\s+/g, ' ').trim();
}

function extractKeywords(text, bias) {
  const base = {
    conservative: ['시장', '성장', '기업', '규제', '투자', '부담', '효율'],
    progressive: ['노동', '권리', '불평등', '공공성', '복지', '안전', '사회'],
    neutral: ['정부', '발표', '통계', '전망', '쟁점', '절차', '분석']
  }[bias];
  const found = base.filter(word => text.includes(word));
  return [...new Set([...found, ...base])].slice(0, 5);
}

function makeSummary(article, group) {
  const text = `${article.title} ${article.description}`;
  return [
    `${article.press} 기사는 “${article.title}”라는 제목으로 이슈를 다룹니다.`,
    `${group.label} 그룹 특성상 ${group.frameHint} 관점이 상대적으로 두드러지는지 확인할 수 있습니다.`,
    `본문 전문 수집이 아닌 RSS 제목·요약 기반 분석이므로, 자세한 맥락은 원문 링크에서 확인하는 방식입니다.`
  ];
}

async function fetchGoogleNewsRss(keyword, source) {
  const q = `${keyword} site:${source.domain}`;
  const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=ko&gl=KR&ceid=KR:ko`;
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
  const response = await fetch(proxyUrl, { cache: 'no-store' });
  if (!response.ok) throw new Error(`RSS fetch failed: ${source.press}`);
  const xmlText = await response.text();
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  return [...doc.querySelectorAll('item')].slice(0, 2).map((item, index) => ({
    id: `${source.domain}-${Date.now()}-${index}`,
    press: source.press,
    title: stripHtml(item.querySelector('title')?.textContent || '제목 없음').replace(/ - .+$/, ''),
    description: stripHtml(item.querySelector('description')?.textContent || ''),
    url: item.querySelector('link')?.textContent || '#',
    date: item.querySelector('pubDate')?.textContent ? new Date(item.querySelector('pubDate').textContent).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10)
  }));
}

window.analyzeLiveNews = async function analyzeLiveNews(keyword = '오늘 주요 뉴스') {
  const groupedArticles = [];

  for (const [bias, group] of Object.entries(window.PRESS_GROUPS)) {
    const settled = await Promise.allSettled(
      group.sources.map(source => fetchGoogleNewsRss(keyword, source))
    );

    const articles = settled
      .flatMap(result => result.status === 'fulfilled' ? result.value : [])
      .filter(article => article.title && article.title !== '제목 없음')
      .slice(0, 4);

    const representative = articles[0];
    if (!representative) continue;

    const fullText = `${representative.title} ${representative.description}`;
    groupedArticles.push({
      id: `${bias}-${keyword}-${representative.id}`.replace(/\s+/g, '-'),
      bias,
      biasKo: group.biasKo,
      press: articles.map(a => a.press).filter((v, i, arr) => arr.indexOf(v) === i).join('·'),
      title: representative.title,
      date: representative.date,
      url: representative.url,
      keywords: extractKeywords(fullText, bias),
      summary: makeSummary(representative, group),
      highlighted_sentence: `${group.label} 프레임: ${group.frameHint}`,
      content: `${representative.description || representative.title}<br><br><a href="${representative.url}" target="_blank" rel="noopener noreferrer">원문 기사 열기</a>`
    });
  }

  if (groupedArticles.length === 0) return window.ISSUE_DATA;

  return [{
    id: `live-${Date.now()}`,
    title: `“${keyword}” 관련 언론사 그룹별 최신 기사`,
    category: inferCategory(keyword + ' ' + groupedArticles.map(a => a.title).join(' ')),
    date: new Date().toISOString().slice(0, 10),
    summaryText: '매일경제·조선일보 등, 한겨레·경향신문 등, 연합뉴스·한국일보 등으로 묶어 최신 기사 제목과 요약문을 자동 분석했습니다.',
    articles: groupedArticles
  }];
};
