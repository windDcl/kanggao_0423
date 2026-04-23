from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.core.settings import get_settings
from app.models.admin_user import AdminUser
from app.models.career_position import CareerPosition
from app.models.insight_article import InsightArticle
from app.models.research_article import ResearchArticle
from app.models.site_setting import SiteSetting
from app.models.team_member import TeamMember


def bootstrap_seed_data(db: Session) -> None:
    settings = get_settings()

    admin = db.query(AdminUser).filter(AdminUser.email == settings.admin_email).first()
    if not admin:
        db.add(
            AdminUser(
                email=settings.admin_email,
                password_hash=hash_password(settings.admin_password),
                display_name="Kanggao Admin",
            )
        )

    site = db.query(SiteSetting).first()
    if not site:
        db.add(
            SiteSetting(
                firm_name="康高律师事务所",
                hero_summary="以审慎、结构化与长期主义的方式，为企业与机构客户提供可执行的法律支持。",
                about_summary="康高专注于复杂商事、合规与争议解决事务，强调判断力、执行力与机构级协同。",
                about_content=(
                    "康高律师事务所以克制、审慎、长期主义为核心方法，"
                    "面向成长型企业、成熟机构与管理团队提供系统化法律支持。"
                ),
                talent_statement="我们寻找判断成熟、文字能力扎实、能在复杂事务中保持结构感的人。",
                address="上海市浦东新区示例大道 88 号",
                phone="+86 21 5555 8888",
                email="hello@kanggao-law.com",
                copyright_text="© 2026 康高律师事务所",
            )
        )

    if not settings.auto_seed_data:
        db.commit()
        return

    if not db.query(TeamMember).first():
        db.add_all(
            [
                TeamMember(
                    slug="lin-jing",
                    name="林静",
                    position="合伙人",
                    short_bio="聚焦复杂商事争议与重大项目风控。",
                    full_bio="长期代理复杂商事争议、股权治理及关键节点交易项目。",
                    education="复旦大学 法学学士\n伦敦大学学院 国际商法硕士",
                    experience="曾任头部综合所争议解决律师；常年服务大型制造、科技与消费企业。",
                    photo_url="/images/placeholder-portrait.svg",
                    resume_url="/files/placeholder-profile.pdf",
                    featured=True,
                    status="published",
                    sort_order=1,
                ),
                TeamMember(
                    slug="zhou-ming",
                    name="周鸣",
                    position="资深律师",
                    short_bio="专注企业合规、数据与跨境业务支持。",
                    full_bio="为平台企业、品牌方与投资机构提供日常合规与交易落地支持。",
                    education="华东政法大学 法学学士",
                    experience="具备互联网、品牌零售与跨境供应链项目经验。",
                    photo_url="/images/placeholder-portrait.svg",
                    resume_url="/files/placeholder-profile.pdf",
                    featured=True,
                    status="published",
                    sort_order=2,
                ),
                TeamMember(
                    slug="he-yan",
                    name="何言",
                    position="律师",
                    short_bio="擅长劳动争议与企业治理支持。",
                    full_bio="长期参与劳动争议、组织优化与内部治理项目。",
                    education="中国政法大学 法学硕士",
                    experience="服务成长型科技企业与专业服务机构。",
                    photo_url="/images/placeholder-portrait.svg",
                    resume_url="/files/placeholder-profile.pdf",
                    featured=True,
                    status="published",
                    sort_order=3,
                ),
            ]
        )

    now = datetime.now(timezone.utc)
    if not db.query(InsightArticle).first():
        db.add_all(
            [
                InsightArticle(
                    slug="compliance-governance-2026",
                    title="企业合规治理中的结构化决策路径",
                    excerpt="在复杂监管环境下，企业需要可复用、可追踪、可审计的合规决策框架。",
                    content_markdown="## 观点\n\n合规不是单点审批，而是组织治理能力的一部分。",
                    cover_image_url="/images/placeholder-cover.svg",
                    published_at=now,
                    featured=True,
                    status="published",
                ),
                InsightArticle(
                    slug="dispute-preparation",
                    title="争议发生前，企业应完成的证据准备",
                    excerpt="证据准备往往决定案件处理节奏，也决定谈判的主动性。",
                    content_markdown="## 核心建议\n\n提前建立资料留存与授权链路。",
                    cover_image_url="/images/placeholder-cover.svg",
                    published_at=now,
                    status="published",
                ),
                InsightArticle(
                    slug="board-risk-review",
                    title="董事会重大决策的法律风险复盘清单",
                    excerpt="在关键决策前设置结构化复盘清单，可以显著降低后续治理摩擦。",
                    content_markdown="## 清单\n\n1. 决策权限\n2. 信息披露\n3. 会议记录",
                    cover_image_url="/images/placeholder-cover.svg",
                    published_at=now,
                    status="published",
                ),
            ]
        )

    if not db.query(ResearchArticle).first():
        db.add_all(
            [
                ResearchArticle(
                    slug="platform-liability-study",
                    title="平台责任认定的最新实务观察",
                    excerpt="围绕平台义务边界、举证责任与治理机制演变进行梳理。",
                    content_markdown="## 摘要\n\n平台责任的判断标准正从单点义务走向体系义务。",
                    attachment_url="/files/placeholder-profile.pdf",
                    published_at=now,
                    featured=True,
                    status="published",
                ),
                ResearchArticle(
                    slug="cross-border-data-review",
                    title="跨境数据流动场景下的合规审查框架",
                    excerpt="从业务必要性、数据类型、合同机制与留痕要求四个维度切入。",
                    content_markdown="## 研究结论\n\n跨境合规需要业务、法务与安全协同设计。",
                    attachment_url="/files/placeholder-profile.pdf",
                    published_at=now,
                    status="published",
                ),
            ]
        )

    if not db.query(CareerPosition).first():
        db.add_all(
            [
                CareerPosition(
                    slug="associate-lawyer",
                    title="律师",
                    location="上海",
                    summary="面向商事、合规与争议解决方向招募具备扎实文字能力的律师。",
                    responsibilities="- 起草法律文件\n- 参与项目与争议支持\n- 进行法规与案例研究",
                    requirements="- 法学背景\n- 两年以上执业经验优先\n- 具备中英文检索与写作能力",
                    contact_email="careers@kanggao-law.com",
                    status="published",
                    sort_order=1,
                ),
                CareerPosition(
                    slug="paralegal",
                    title="律师助理",
                    location="上海",
                    summary="支持团队进行项目管理、研究整理与日常材料准备。",
                    responsibilities="- 协助法律检索\n- 维护项目资料\n- 配合文书整理",
                    requirements="- 法学相关专业\n- 细致稳健\n- 有较强协同意识",
                    contact_email="careers@kanggao-law.com",
                    status="published",
                    sort_order=2,
                ),
            ]
        )

    db.commit()
