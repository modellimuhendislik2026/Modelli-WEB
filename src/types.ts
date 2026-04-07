export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}
