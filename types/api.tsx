export interface MetaData {
    meta_title: string;
    meta_description: string;
    canonical_url: string;
}

export interface Banner {
    banner_image_url: string;
    banner_video_url?: string;
    banner_mobile_video_url?: string;
}

export interface TokenResponse {
    access_token: string;
}

export interface HomeIntroProps {
    introduction_caption: string;
    introduction_description: string;
}

export interface HomeMilestoneProps {
    milestone_caption: string;
    milestone_achievement: string;
}

export interface HomeBlockProps {
    block_caption: string;
    block_description: string;
    block_image_url: string;
}

export interface HomeProjectProps {
    project_name: string;
    project_thumbnail_url: string;
    project_url_slug: string;
    project_location: string;
    project_tagline: string;
}

export interface HomeBlogProps {
    blog_title: string;
    blog_url_slug: string;
    blog_article_url: string;
    blog_thumbnail_url: string;
}

export interface WhyUsHighlightProps {
    highlight_caption: string;
    highlight_icon_url: string;
}

export interface WhyUsSectionProps {
    section_caption: string;
    section_description: string;
    section_image_url: string;
}

export interface SustainabilityIntroductionProps {
    introduction_caption: string;
    introduction_description: string;
    introduction_image_url: string;
}

export interface SustainabilityInitiativeProps {
    initiative_caption: string;
    initiative_description: string;
    initiative_icon_url: string;
}

export interface SustainabilityCollaboratorIntroductionProps {
    introduction_caption: string;
    introduction_description: string;
}

export interface SustainabilityCollaboratorProps {
    collaborator_caption: string;
    collaborator_image_url: string;
}

export interface SustainabilityPartnerProps {
    partner_name: string;
    partner_logo_url: string;
}

export interface BlogListingProps {
    category_name: string;
    blog_title: string;
    blog_published_date: Date;
    blog_thumbnail_url: string;
    blog_url_slug: string;
    blog_article_url: string;
    meta_description: string;
}

export interface BlogProps {
    blog_title: string;
    blog_published_date: Date;
    blog_thumbnail_url: string;
    blog_content: string;
    meta_title: string;
    meta_description: string;
    banner_image_url: string;
    canonical_url: string;
}

export interface PortfolioIntroductionProps {
    introduction_caption: string;
    introduction_description: string;
}

export interface ProjectListingProps {
    project_name: string;
    project_thumbnail_url: string;
    project_url_slug: string;
    project_location: string;
    project_tagline: string;
    project_status: string;
}

export interface PortfolioTeamProps {
    team_name: string;
    team_designation: string;
    team_linkedin_url: string;
    team_email_address: string;
    team_thumbnail_url: string;
}

type ProjectDetailProps = {
    title: string;
    title_icon: string;
    title_white_icon: string;
    value: string;
}

type ProjectHighlightProps = {
    highlight_caption: string;
    highlight_icon: string;
    highlight_thumbnail: string;
}

type ProjectGalleryProps = {
    gallery_caption: string;
    gallery_image: string;
}

type ProjectPartnerProps = {
    partner_name: string;
    partner_logo: string;
}

type ProjectLandmarkProps = {
    landmark_name: string;
    landmark_distance: string;
}

type ProjectFAQProps = {
    faq_question: string;
    faq_answer: string;
}

export interface ProjectProps {
    id: number;
    project_name: string;
    project_location: string;
    project_status: string;
    project_thumbnail_url: string;
    project_description: string;
    project_google_maps_embed_url: string;
    project_brochure: string;
    meta_title: string;
    meta_description: string;
    banner_image_url: string;
    canonical_url: string;
    details_data: ProjectDetailProps[];
    highlights_data: ProjectHighlightProps[];
    gallery_data: ProjectGalleryProps[];
    partners_data: ProjectPartnerProps[];
    landmarks_data: ProjectLandmarkProps[];
    faqs_data: ProjectFAQProps[];
}