"use client";

import { useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowLeft, ArrowUpRight, BarChart3, BrainCircuit,
  Check, ChevronDown, CircleHelp, Globe2, GraduationCap, Menu,
  Moon, ShieldCheck, Sparkles, Sun, TrendingUp, X, Zap,
} from "lucide-react";
import { messages, type Locale } from "@/lib/i18n";

const features = [
  { icon: Zap, title: "feature1Title", text: "feature1Text", number: "01" },
  { icon: BarChart3, title: "feature2Title", text: "feature2Text", number: "02" },
  { icon: Sparkles, title: "feature3Title", text: "feature3Text", number: "03" },
  { icon: GraduationCap, title: "feature4Title", text: "feature4Text", number: "04" },
] as const;

const chartBars = [34, 41, 38, 48, 44, 54, 49, 61, 58, 52, 67, 63, 72, 66, 78, 71, 83, 75, 88, 82, 94, 86, 98, 91, 105, 97, 111, 104, 119, 112, 124, 116, 132, 124, 139, 130, 146, 136, 151, 142];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = messages[locale];
  const isAr = locale === "ar";

  const changeLocale = () => {
    const next = locale === "ar" ? "en" : "ar";
    setLocale(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  return (
    <main className={light ? "site light" : "site"} dir={isAr ? "rtl" : "ltr"}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Gold Insight home">
          <span className="brand-mark"><TrendingUp size={23} strokeWidth={1.8} /></span>
          <span><strong>GOLD INSIGHT</strong><small>Trade smarter. See clearer.</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={t.menu} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav open" : "nav"}>
          {t.nav.map((item, index) => (
            <a key={item} href={["#home", "#features", "#how", "#pricing", "#academy"][index]} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="top-actions">
          <button className="icon-button" aria-label="Toggle theme" onClick={() => setLight(!light)}>{light ? <Moon size={17} /> : <Sun size={17} />}</button>
          <button className="lang-button" onClick={changeLocale}><Globe2 size={15} /> {isAr ? "EN" : "العربية"} <ChevronDown size={13} /></button>
          <a className="login-link" href="#signup">{t.login}</a>
          <a className="button button-small" href="#signup">{t.getStarted}<ArrowLeft size={15} /></a>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</div>
          <h1>{t.heroTitle}<br /><span>{t.heroAccent}</span></h1>
          <p className="hero-description">{t.heroText}</p>
          <div className="hero-actions">
            <a className="button" href="#signup">{t.getStarted}<ArrowLeft size={17} /></a>
            <a className="button button-ghost" href="#features">{t.explore}<ArrowDownLeft size={16} /></a>
          </div>
          <div className="trust-row">
            <div><ShieldCheck size={18} /><span><b>Risk-aware</b><small>{isAr ? "تركيز على إدارة المخاطر" : "Risk management first"}</small></span></div>
            <div><BarChart3 size={18} /><span><b>Market focused</b><small>{isAr ? "تركيز الإصدار الأول على الذهب" : "Gold-focused first release"}</small></span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="visual-topline"><span className="live-dot" /> XAUUSD <span className="visual-tag">{t.marketStatus}</span></div>
          <div className="visual-price"><strong>Gold / USD</strong><span>Market preview</span></div>
          <div className="visual-chart">
            <div className="chart-grid"><i /><i /><i /><i /></div>
            <svg viewBox="0 0 640 220" role="img" aria-label="Illustrative gold price chart">
              <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#d6a84b" stopOpacity=".32" /><stop offset="100%" stopColor="#d6a84b" stopOpacity="0" /></linearGradient></defs>
              <path d="M0 176 C35 164 40 130 78 145 S120 170 150 126 S198 148 228 112 S270 135 306 90 S350 120 384 78 S420 106 452 66 S492 96 524 48 S570 75 604 30 S624 45 640 16 L640 220 L0 220Z" fill="url(#chartFill)" />
              <path d="M0 176 C35 164 40 130 78 145 S120 170 150 126 S198 148 228 112 S270 135 306 90 S350 120 384 78 S420 106 452 66 S492 96 524 48 S570 75 604 30 S624 45 640 16" fill="none" stroke="#e9bd62" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="visual-bottom"><span>{t.marketLabel}</span><strong> XAUUSD </strong><span className="visual-chip">Preview</span></div>
          <div className="floating-note"><span className="note-icon"><Sparkles size={16} strokeWidth={1.8} /></span><span><b>{isAr ? "رؤية أوضح للسوق" : "A clearer market view"}</b><small>{isAr ? "تحليل وإشارات في مساحة واحدة" : "Analysis and signals in one place"}</small></span></div>
          <div className="gold-orbit" />
        </div>
      </section>

      <section className="market-strip section-wrap">
        <div className="market-label"><span className="live-dot" />{t.liveMarket}</div>
        <div className="market-value"><span>XAUUSD</span><strong>Gold / USD</strong></div>
        <div className="market-note">{isAr ? "سيتم عرض الأسعار الحية بعد ربط مزود بيانات مرخص." : "Live prices will appear after a licensed data provider is connected."}</div>
      </section>

      <section className="section-wrap section-block" id="features">
        <div className="section-heading">
          <div className="eyebrow">{t.featuresEyebrow}</div>
          <h2>{t.featuresTitle}</h2><p>{t.featuresText}</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return <article className="feature-card" key={feature.number}>
              <div className="feature-card-top"><span className="feature-icon"><Icon size={21} strokeWidth={1.8} /></span><span className="feature-number">{feature.number}</span></div>
              <h3>{t[feature.title]}</h3><p>{t[feature.text]}</p>
              <span className="card-arrow"><ArrowLeft size={16} /></span>
            </article>;
          })}
        </div>
      </section>

      <section className="section-wrap section-block signals-section" id="signals">
        <div className="section-heading">
          <div className="eyebrow">{t.signalsEyebrow}</div>
          <h2>{t.signalsTitle}</h2>
          <p>{t.signalsText}</p>
        </div>
        <div className="signal-layout">
          <article className="signal-card">
            <div className="signal-card-head"><span className="signal-symbol"><Activity size={19} /></span><span className="signal-state">{t.signalStatus}</span></div>
            <div className="signal-market"><strong>XAUUSD</strong><span>{isAr ? "سيناريو تعليمي" : "Educational scenario"}</span></div>
            <div className="signal-direction"><span>{isAr ? "سيناريو صاعد افتراضي" : "Hypothetical bullish scenario"}</span><b>↗</b></div>
            <div className="signal-levels">
              <div><small>{t.signalEntry}</small><strong>— — —</strong></div>
              <div><small>{t.signalInvalidation}</small><strong>— — —</strong></div>
              <div><small>{t.signalTargets}</small><strong>— — —</strong></div>
            </div>
            <p className="signal-disclaimer">{isAr ? "لا توجد أسعار أو توصيات فعلية في هذه المعاينة." : "No actual prices or trading recommendations are shown in this preview."}</p>
          </article>
          <div className="signal-benefits">
            <div><span>01</span><div><b>{isAr ? "سبب واضح" : "Clear rationale"}</b><p>{isAr ? "كل فكرة يجب أن تشرح السياق الفني الذي تستند إليه." : "Every idea should explain the technical context behind it."}</p></div></div>
            <div><span>02</span><div><b>{isAr ? "مستوى إبطال محدد" : "Defined invalidation"}</b><p>{isAr ? "اعرف متى تصبح الفكرة غير صالحة بدل التمسك بها." : "Know when a setup is no longer valid instead of holding on."}</p></div></div>
            <div><span>03</span><div><b>{isAr ? "مراجعة قبل النشر" : "Reviewed before publishing"}</b><p>{isAr ? "الإشارات الآلية تمر بموافقة الإدارة قبل ظهورها للمستخدمين." : "Automated ideas require admin approval before users can see them."}</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block intelligence-section">
        <div className="intelligence-panel">
          <div className="intelligence-copy">
            <div className="eyebrow"><BrainCircuit size={16} />{t.intelligenceEyebrow}</div>
            <h2>{t.intelligenceTitle}</h2>
            <p>{t.intelligenceText}</p>
          </div>
          <div className="assistant-preview">
            <div className="assistant-top"><span><i /> GOLD INSIGHT AI</span><small>{isAr ? "معاينة للمساعد" : "Assistant preview"}</small></div>
            <div className="assistant-message user-message">{t.intelligencePrompt}</div>
            <div className="assistant-message ai-message"><span className="ai-avatar"><Sparkles size={15}/></span><p>{t.intelligenceAnswer}</p></div>
            <div className="assistant-input"><span>{isAr ? "اكتب سؤالك هنا..." : "Type your question..."}</span><span className="assistant-send"><ArrowUpRight size={16}/></span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block risk-section">
        <div className="risk-heading">
          <span className="risk-icon"><ShieldCheck size={23}/></span>
          <div><div className="eyebrow">{t.riskEyebrow}</div><h2>{t.riskTitle}</h2><p>{t.riskText}</p></div>
        </div>
        <div className="risk-points">
          {[t.riskPoint1,t.riskPoint2,t.riskPoint3].map((point,index)=><div key={point}><span>0{index+1}</span><Check size={17}/><b>{point}</b></div>)}
        </div>
      </section>

      <section className="section-wrap workflow section-block" id="how">
        <div className="section-heading">
          <div className="eyebrow">{t.howEyebrow}</div><h2>{t.howTitle}</h2>
        </div>
        <div className="steps-grid">
          {[t.step1Title, t.step2Title, t.step3Title].map((title, i) => (
            <article className="step-card" key={title}>
              <span className="step-index">0{i + 1}</span>
              <div className="step-icon">{i === 0 ? <TrendingUp size={23} strokeWidth={1.8} /> : i === 1 ? <BarChart3 size={23} strokeWidth={1.8} /> : <ArrowUpRight size={23} strokeWidth={1.8} />}</div>
              <h3>{title}</h3><p>{[t.step1Text, t.step2Text, t.step3Text][i]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap preview-section section-block" id="academy">
        <div className="preview-copy"><div className="eyebrow">{t.previewEyebrow}</div><h2>{t.previewTitle}</h2><p>{t.previewText}</p><ul><li><Check />{isAr ? "متابعة حركة الذهب" : "Gold market monitoring"}</li><li><Check />{isAr ? "إشارات وتحليلات منظمة" : "Structured signals and analysis"}</li><li><Check />{isAr ? "تجربة عربية وإنجليزية" : "Arabic and English experience"}</li></ul></div>
        <div className="dashboard-preview">
          <div className="preview-head"><span>GOLD INSIGHT <small>WORKSPACE PREVIEW</small></span><span className="preview-pill">XAUUSD</span></div>
          <div className="preview-stats"><div><small>{isAr ? "الأداة" : "Instrument"}</small><b>Gold / USD</b></div><div><small>{isAr ? "نوع المحتوى" : "Workspace"}</small><b>{isAr ? "تحليل السوق" : "Market insights"}</b></div></div>
          <div className="preview-bars">{chartBars.map((height, i) => <i key={i} style={{ height: height + "px" }} />)}</div>
          <div className="preview-footer"><span><span className="live-dot" /> {isAr ? "معاينة تصميمية" : "Design preview"}</span><span>Gold Insight</span></div>
        </div>
      </section>

      <section className="section-wrap section-block pricing-section" id="pricing">
        <div className="section-heading"><div className="eyebrow">{t.pricingEyebrow}</div><h2>{t.pricingTitle}</h2><p>{t.pricingText}</p></div>
        <div className="pricing-grid">
          {[{name:t.freePlan,price:t.freePrice,desc:t.freeDesc,items:[isAr?"محتوى تعريفي أساسي":"Essential platform overview",isAr?"متابعة تحديثات المنصة":"Platform updates"],featured:false},{name:t.proPlan,price:t.proPrice,desc:t.proDesc,items:[isAr?"تحليلات موسعة":"Deeper analysis",isAr?"أدوات متابعة متقدمة":"Advanced monitoring tools"],featured:true},{name:t.vipPlan,price:t.vipPrice,desc:t.vipDesc,items:[isAr?"مزايا إضافية":"Additional benefits",isAr?"محتوى مميز":"Premium content"],featured:false}].map((plan) => (
            <article className={plan.featured?"price-card featured":"price-card"} key={plan.name}>
              {plan.featured && <span className="popular-label">{isAr?"قريبًا":"Coming soon"}</span>}
              <h3>{plan.name}</h3><div className="price">{plan.price}</div><p>{plan.desc}</p><ul>{plan.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><a href="#signup" className={plan.featured?"button":"button button-ghost"}>{t.planButton}<ArrowLeft size={15}/></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap faq-section section-block">
        <div className="section-heading"><div className="eyebrow">{t.faqEyebrow}</div><h2>{t.faqTitle}</h2></div>
        <div className="faq-list">
          {[[t.faqQ1,t.faqA1],[t.faqQ2,t.faqA2],[t.faqQ3,t.faqA3]].map(([q,a], index)=>(
            <article className={openFaq === index ? "faq-item expanded" : "faq-item"} key={q}>
              <CircleHelp size={19} aria-hidden="true"/>
              <div className="faq-content">
                <button className="faq-question" type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                  <span>{q}</span><ChevronDown size={17} />
                </button>
                {openFaq === index && <p>{a}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap cta-section" id="signup">
        <div className="cta-glow" /><div><div className="eyebrow">{isAr?"ابدأ رحلتك":"Start your journey"}</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><a className="button" href="#pricing">{t.getStarted}<ArrowLeft size={17}/></a>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark"><TrendingUp size={23}/></span><span><strong>GOLD INSIGHT</strong><small>Trade smarter. See clearer.</small></span></a>
        <p>{t.footerNote}</p><div className="footer-bottom"><span>{t.footerRights}</span><span> {isAr?"منصة مستقلة للتحليل والتعليم":"Independent analysis & education platform"}</span></div>
      </footer>
    </main>
  );
}