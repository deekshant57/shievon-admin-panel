import { toInteger } from 'lodash';
import type { NextPage } from 'next';

export type NextPageWithLayout<P = {}> = NextPage<P> & {
  authorization?: boolean;
  getLayout?: (page: React.ReactElement) => React.ReactNode;
};

export enum SortOrder {
  Asc = 'asc',
  Desc = 'desc',
}

export enum CouponType {
  FIXED = 'fixed',
  PERCENTAGE = 'percentage',
  FREE_SHIPPING = 'free_shipping',
}

export enum ProductType {
  /** Single product: one SKU; variant attributes (e.g. Size, Color) if present are single-select. API value remains 'simple'. */
  Single = 'simple',
  /** Variable product: multiple SKUs; variant attributes are multi-select, cartesian product of options. */
  Variable = 'variable',
}
export enum StoreNoticePriorityType {
  High = 'high',
  Medium = 'medium',
  Low = 'low',
}
export enum StoreNoticeType {
  all_vendor = 'all_vendor',
  specific_vendor = 'specific_vendor',
  all_shop = 'all_shop',
  specific_shop = 'specific_shop',
}

export enum PaymentGateway {
  STRIPE = 'STRIPE',
  COD = 'CASH_ON_DELIVERY',
  CASH = 'CASH',
  FULL_WALLET_PAYMENT = 'FULL_WALLET_PAYMENT',
  PAYPAL = 'PAYPAL',
  MOLLIE = 'MOLLIE',
  RAZORPAY = 'RAZORPAY',
  PAYMONGO = 'PAYMONGO',
  PAYSTACK = 'PAYSTACK',
  XENDIT = 'XENDIT',
  SSLCOMMERZ = 'SSLCOMMERZ',
  IYZICO = 'IYZICO',
  BKASH = 'BKASH',
  FLUTTERWAVE = 'FLUTTERWAVE',
}

export enum ProductStatus {
  Publish = 'publish',
  Draft = 'draft',
  UnderReview = 'under_review',
  Approved = 'approved',
  UnPublish = 'unpublish',
  Rejected = 'rejected',
}
export enum WithdrawStatus {
  Approved = 'APPROVED',
  Pending = 'PENDING',
  OnHold = 'ON_HOLD',
  Rejected = 'REJECTED',
  Processing = 'PROCESSING',
}

export enum ShippingType {
  Fixed = 'fixed',
  Percentage = 'percentage',
  Free = 'free_shipping',
}

export enum AddressType {
  Billing = 'billing',
  Shipping = 'shipping',
}
export enum RefundPolicyTarget {
  vendor = 'vendor',
  customer = 'customer',
}
export enum RefundPolicyStatus {
  Approved = 'approved',
  Pending = 'pending',
}

export interface GoogleMapLocation {
  lat?: number | string;
  lng?: number | string;
  street_number?: string;
  route?: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
  formatted_address?: string;
  placeName?: string;
}

export type QueryOptionsType = {
  page?: number;
  name?: string;
  shop_id?: number;
  limit?: number;
  orderBy?: string;
  sortedBy?: SortOrder;
};

export enum OrderStatus {
  PENDING = 'order-pending',
  PROCESSING = 'order-processing',
  READY_FOR_PICKUP = 'order-ready-for-pickup',
  READY_FOR_DELIVERY = 'order-ready-for-delivery',
  COMPLETED = 'order-completed',
  CANCELLED = 'order-cancelled',
  REFUNDED = 'order-refunded',
  FAILED = 'order-failed',
  AT_LOCAL_FACILITY = 'order-at-local-facility',
  OUT_FOR_DELIVERY = 'order-out-for-delivery',
}

export type FulfillmentMode = 'pickup' | 'delivery';

export type DeliveryShipmentStatus =
  | 'pending_dispatch'
  | 'pending'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'aborted'
  | 'fallback_pickup';

export interface DeliveryPilot {
  name: string;
  phone: string;
}

export interface DeliveryPilotLocation {
  latitude: number;
  longitude: number;
  updated_at: string;
}

export interface OrderDelivery {
  id?: string;
  order_id?: string;
  shop_id?: number;
  partner?: string;
  external_order_id?: string;
  shipment_status?: DeliveryShipmentStatus | string;
  partner_status?: string | null;
  vehicle_type_id?: string;
  goods_types?: string[];
  estimated_fare?: number | null;
  actual_fare?: number | null;
  distance_km?: number | null;
  estimated_duration_min?: number | null;
  pilot?: DeliveryPilot | null;
  pilot_location?: DeliveryPilotLocation | null;
  vehicle_number?: string | null;
  dispatch_at?: string | null;
  fallback_to_pickup_at?: string | null;
  attempt_count?: number;
  created_at?: string;
  updated_at?: string;
}

export type FulfillmentCapability = 'delivery' | 'appointment';

export type ProductFulfillmentStatus =
  | 'preparing'
  | 'ready_for_pickup'
  | 'ready_for_delivery'
  | 'rider_requested'
  | 'rider_assigned'
  | 'out_for_delivery'
  | 'delivered'
  | 'delivery_failed'
  | 'picked_up'
  | 'unable_to_fulfill';

export type ServiceBookingStatus =
  | 'pending'
  | 'completed'
  | 'unable_to_fulfill'
  | 'cancelled';

export interface ProductFulfillmentLine {
  id: string;
  fulfillment_status?: string | null;
  fulfillment_capability?: FulfillmentCapability | string | null;
  quantity?: number;
  picked_up_quantity?: number;
  ready_for_pickup_at?: string | null;
  picked_up_at?: string | null;
  unable_to_fulfill_reason?: string | null;
  line_status?: string;
  item_kind?: string;
}

export interface ProductFulfillment {
  lines: ProductFulfillmentLine[];
}

export interface ServiceFulfillmentItem {
  id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  service_offering?: { id: string; name: string; slug: string } | null;
}

export interface ServiceFulfillment {
  booking_id: string | null;
  booking_number?: string;
  status?: string;
  payment_status?: string;
  items: ServiceFulfillmentItem[];
}

export interface OrderItem {
  id: string;
  quantity?: number;
  picked_up_quantity?: number;
  fulfillment_status?: string | null;
  fulfillment_capability?: FulfillmentCapability | string | null;
  item_kind?: 'product' | 'service';
  name?: string;
  unit_price?: number;
  product?: { id?: string; name?: string } | null;
}

export enum FlashSaleType {
  PERCENTAGE = 'percentage',
  FIXED_RATE = 'fixed_rate',
  DEFAULT = 'percentage',
  // WALLET_POINT_GIFT = 'wallet_point_gift',
  // FREE_SHIPPING = 'free_shipping',
}

export interface TodayTotalOrderByStatus {
  pending: number;
  processing: number;
  complete: number;
  cancelled: number;
  refunded: number;
  failed: number;
  localFacility: number;
  outForDelivery: number;
}

export enum PaymentStatus {
  PENDING = 'payment-pending',
  PROCESSING = 'payment-processing',
  SUCCESS = 'payment-success',
  FAILED = 'payment-failed',
  REVERSAL = 'payment-reversal',
  COD = 'payment-cash-on-delivery',
}

export interface NameAndValueType {
  name: string;
  value: string;
}
export enum Permission {
  SuperAdmin = 'super_admin',
  StoreOwner = 'store_owner',
  Staff = 'staff',
  Customer = 'customer',
}

export interface GetParams {
  slug: string;
  language: string;
}

export interface QueryOptions {
  language: string;
  limit?: number;
  page?: number;
  orderBy?: string;
  sortedBy?: SortOrder;
}

export interface ShopSocialInput {
  icon?: string;
  url?: string;
}

export interface PaginatorInfo<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: any[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  permissions: string[];
  role: string;
  isEmailVerified?: boolean;
}

// Me endpoint response
export interface MeResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    is_active: boolean;
    permissions: string[];
    role: string;
  };
}

// Verify-email OTP (one-time email verification after password register/login)
export interface SendVerifyEmailOtpInput {
  email: string;
}

export interface SendVerifyEmailOtpResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    expires_at: string;
  };
}

export interface VerifyEmailOtpInput {
  email: string;
  code: string;
}

export interface VerifyEmailOtpResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    token: string;
    permissions: string[];
    role: string;
    isEmailVerified: boolean;
  };
}

export interface SendAccountDeletionOtpInput {
  email: string;
}

export interface SendAccountDeletionOtpResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    expires_at: string;
  };
}

export interface ConfirmAccountDeletionInput {
  email: string;
  code: string;
}

export interface ConfirmAccountDeletionResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    id: string;
  };
}

/** Banner item in type settings (title, description, image URLs) */
export interface TypeSettingsBanner {
  title?: string;
  description?: string;
  image: { original: string; thumbnail: string };
}

/** Video item in Type create/update payload (url from POST /attachments/videos) */
export interface TypeVideoItem {
  url: string;
}

/** Response item from POST /attachments/videos */
export interface VideoUploadItem {
  id: number;
  url: string;
}

/** Response from POST /attachments/videos */
export interface VideoUploadResponse {
  code: number;
  status: boolean;
  message: string;
  data: VideoUploadItem[];
}

export interface Type {
  id: string;
  name: string;
  icon: string;
  slug: string;
  is_serviceable?: boolean;
  /** Display order in UI (ascending). */
  sort_order?: number;
  /** Type icon image (from attachment). Use image_id on create/update. */
  image?: Attachment;
  /** Attachment id for type icon. Sent as image_id on PUT. */
  image_id?: number | null;
  promotional_sliders?: AttachmentInput[];
  settings?: TypeSettings;
  /** Video URLs (from upload); used in create/update as video: [{ url }, ...] */
  video?: TypeVideoItem[];
  products?: ProductPaginator;
  created_at: string;
  updated_at: string;
  translated_languages: string[];
}

/** Create type – all optional at DTO level; API uses defaults (e.g. slug from name, language: 'en'). image_id is update-only (ignored on create). */
export interface CreateTypePayload {
  name?: string;
  slug?: string;
  icon?: string;
  language?: string;
  is_serviceable?: boolean;
  /** Display order in UI (ascending). */
  sort_order?: number;
  settings?: TypeSettingsInput;
  video?: TypeVideoItem[];
  /** Update-only: attachment ID from upload; null to clear icon. Ignored on POST. */
  image_id?: number | null;
}

/** Update type – all optional; send only what you change. image_id: attachment ID from upload; null to clear icon. */
export type UpdateTypePayload = CreateTypePayload;

/** Alias for create type request body (API accepts all optional; name is typically required by UI). */
export type CreateTypeInput = CreateTypePayload;

export interface Category {
  id: string;
  name: string;
  slug: string;
  is_serviceable?: boolean;
  translated_languages: string[];
  parent?: number;
  /** Present on list responses for cascader filtering */
  parent_id?: number | null;
  /** Present on list responses for filtering by type */
  type_id?: number | null;
  children: Category[];
  details?: string;
  image?: Attachment;
  icon?: string;
  type: Type;
  products: Product[];
  created_at: string;
  updated_at: string;
}

export interface Attribute {
  id: string;
  name: string;
  slug: string;
  values: AttributeValue[];
  shop_id?: number;
  translated_languages: string[];
  language?: string;
}

export interface AttributeValueInput {
  id?: number;
  value: string;
  meta?: string;
}

export interface CreateAttributeInput {
  name: string;
  shop_id: number;
  language?: string;
  values: AttributeValueInput;
}

export interface AttributeValueCreateInput {
  value: string;
  meta: string;
  attribute_id?: number;
}

export interface VariationProductPivot {
  price?: number;
}

export interface AttributeValue {
  id: string;
  value?: string;
  attribute?: Attribute;
  products: Product[];
  pivot?: VariationProductPivot;
  meta?: string;
}

export interface Variation {
  id?: string;
  title?: string;
  image?: Attachment;
  gallery?: Attachment[];
  digital_files?: DigitalFile;
  price?: number;
  sku?: string;
  is_disable?: boolean;
  sale_price?: number;
  quantity?: number;
  options?: VariationOption[];
  // EAV variant-level attributes (definition_code + value/enum_value_id)
  attributes?: ProductAttributeValueInput[];
}

export interface DigitalFile {
  created_at?: string;
  id: string;
  attachment_id: string;
  file_name: string;
  updated_at?: string;
  url: string;
}

export interface VariationOption {
  name?: string;
  value?: string;
}

export interface VariationOptionInput {
  name?: string;
  value?: string;
}

export type ProductImageViewType =
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'detail'
  | 'other'
  | 'unknown';

export interface Attachment {
  thumbnail: string;
  original: string;
  id?: string;
  /** Optional garment/camera side for AI enrichment. */
  view_type?: ProductImageViewType | string;
}

export interface AttachmentInput {
  thumbnail: string;
  original: string;
  id?: string;
  file_name?: string;
  view_type?: ProductImageViewType | string;
}

export interface ConnectTypeBelongsTo {
  connect?: string;
}

export interface IImage {
  __typename?: string;
  id: string;
  thumbnail: string;
  original: string;
  /** Shop banner video URL from GET shop; null when no video is set. */
  video?: string | null;
}

export interface ServiceScheduleEntry {
  day: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  enabled: boolean;
  open: string; // "HH:mm" 24-hour format
  close: string; // "HH:mm" 24-hour format
}

export interface Shop {
  id?: string;
  owner_id?: number;
  owner?: User;
  staffs?: User[];
  is_active?: boolean;
  is_serviceable?: boolean;
  orders_count?: number;
  products_count?: number;
  balance?: Balance;
  name?: string;
  slug?: string;
  description?: string;
  cover_image: IImage;
  logo: IImage;
  address?: UserAddress;
  settings?: ShopSettings;
  timings?: { open?: string; close?: string };
  timezone?: string;
  created_at?: string;
  updated_at?: string;
  ownership_history?: {
    status: OwnerShipTransferStatus;
  };
  notification_action?: NotificationAction;
}

export interface Balance {
  id?: string;
  admin_commission_rate?: number;
  shop?: Shop;
  total_earnings?: number;
  withdrawn_amount?: number;
  current_balance?: number;
  payment_info?: PaymentInfo;
}

export type PaymentInfoVerificationStatus =
  | 'unverified'
  | 'pending'
  | 'verified'
  | 'failed';

export interface PaymentInfo {
  account?: string | number;
  name?: string;
  email?: string;
  bank?: string;
  ifsc?: string;
  upi?: string;
  verification_status?: PaymentInfoVerificationStatus;
}

export interface PaymentInfoInput {
  account?: string | number;
  name?: string;
  email?: string;
  bank?: string;
  ifsc?: string;
  upi?: string;
}

export interface VendorSettlementSummary {
  shop_id?: number | string;
  received?: number;
  total_earnings?: number;
  pending?: number;
  todays_collection?: number;
  total_collection?: number;
  withdrawn_amount?: number;
  current_balance?: number;
  settlement_eta_message?: string;
  payment_info?: PaymentInfo;
  on_hold?: boolean;
}

export type SettlementBlockReason =
  | 'BELOW_MINIMUM'
  | 'BANK_INCOMPLETE'
  | 'BANK_UNVERIFIED'
  | 'ALREADY_QUEUED'
  | 'ON_HOLD'
  | 'NO_PENDING';

export interface SettlementDeskBankInfo {
  verification_status?: PaymentInfoVerificationStatus;
  incomplete?: boolean;
  name?: string;
  bank?: string;
  ifsc?: string;
  masked_account?: string;
}

export interface SettlementDeskOpenPayout {
  id: string;
  amount: number;
  status?: string;
  status_key?: string;
}

export interface SettlementDeskRow {
  shop_id: number | string;
  shop_name: string;
  shop_slug: string;
  pending: number;
  received?: number;
  total_earnings?: number;
  todays_collection?: number;
  total_collection?: number;
  settlement_eta_message?: string;
  bank?: SettlementDeskBankInfo | null;
  open_payout?: SettlementDeskOpenPayout | null;
  on_hold?: boolean;
  can_queue: boolean;
  block_reason?: SettlementBlockReason | null;
  min_payout_amount?: number;
}

export interface SettlementDeskMeta {
  ready_count?: number;
  attention_count?: number;
  queued_count?: number;
  total_pending_ready?: number;
}

export interface SettlementDeskQueryOptions {
  tab?: 'ready' | 'attention' | 'all';
  search?: string;
  page?: number;
  limit?: number;
  min_pending?: number;
}

export interface SettlementDeskPaginator {
  data: SettlementDeskRow[];
  meta?: SettlementDeskMeta;
  // loose paginator fields from API
  current_page?: number;
  last_page?: number;
  per_page?: number;
  total?: number;
  paginator?: Record<string, unknown>;
}

export interface BatchWithdrawItemInput {
  shop_id: number;
  amount: number;
  note?: string | null;
}

export interface BatchWithdrawFailedItem {
  shop_id?: number | string;
  id?: string;
  code?: string;
  message?: string;
}

export interface BatchQueueWithdrawsResponse {
  created: Withdraw[];
  failed: BatchWithdrawFailedItem[];
}

export interface BatchMarkPaidWithdrawsResponse {
  updated: Withdraw[];
  failed: BatchWithdrawFailedItem[];
}

export interface BalanceInput {
  id?: string;
  payment_info: PaymentInfoInput;
}

export interface shopMaintenance {
  image: Attachment;
  title: string;
  description: string;
  start: Date;
  until: Date;
}
export interface ShopSettings {
  socials?: ShopSocials[];
  contact: string;
  location: Location;
  website: string;
  timings?: { open?: string; close?: string };
  serviceSchedule?: ServiceScheduleEntry[];
  notifications: {
    email: string;
    enable: boolean;
  };
  askForAQuote: {
    enable: boolean;
    content: string;
    quote: string;
  };
  isShopUnderMaintenance?: string;
  shopMaintenance: shopMaintenance;
}

export interface Location {
  lat?: number;
  lng?: number;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
  /** Form-only. Stripped before the shop is saved. */
  pinAdjusted?: boolean;
}

export interface ShopSocials {
  icon?: string;
  url?: string;
}

export interface UserAddress {
  country?: string;
  city?: string;
  state?: string;
  zip?: string;
  street_address?: string;
}

export interface MakeAdminInput {
  user_id: string;
}

export interface User {
  id: string;
  name: string;
  shops: Shop[];
  managed_shop: Shop;
  is_active: boolean;
  email: string;
  created_at: string;
  updated_at: string;
  profile?: Profile;
  address: Address[];
  orders?: OrderPaginator;
  email_verified: boolean;
  // Optional extended profile fields returned by /api/me
  first_name?: string;
  last_name?: string;
  mobile_no?: string;
  phone?: string;
  date_of_birth?: string;
  gender?: string;
  avatar?: Attachment;
  bio?: string | null;
}

export interface Domain {
  id: String;
  url: String;
}
export interface LicenseAdditionalData {
  quotaExceeded: boolean;
  supportValid: boolean;
  licenseValid: boolean;
  licenseRemaining: string;
  purchaseUrl: string;
}

export interface UpdateUser {
  name?: string;
  profile?: UserProfileInput;
  address?: UserAddressUpsertInput[];
}

// Payload shape for PUT /api/me (all fields optional).
export interface UpdateMeInput {
  name?: string;
  first_name?: string;
  last_name?: string;
  mobile_no?: string;
  phone?: string;
  date_of_birth?: string; // ISO date string, e.g. "1995-08-15"
  gender?: string;
  avatar?: AttachmentInput | null;
  /** Attachment id from POST /attachments; set/update profile image. */
  profile_image_attachment_id?: number | null;
  /** { original, thumbnail } from upload; null to remove profile image. */
  profile_image_url?: { original?: string; thumbnail?: string } | null;
  bio?: string | null;
}

export interface Profile {
  id: string;
  avatar?: Attachment;
  bio?: string;
  contact?: string;
  socials?: Social[];
  customer?: User;
}

export interface Social {
  type?: string;
  link?: string;
}

export interface Address {
  id: string;
  title?: string;
  default?: boolean;
  address?: UserAddress;
  type?: string;
  customer?: User;
  location: GoogleMapLocation;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  translated_languages: string[];
  orders: Order[];
  type: string;
  image: string;
  amount: number;
  active_from: string;
  expire_at: string;
  created_at: string;
  updated_at: string;
  target?: boolean;
  shop_id?: string;
  is_approve?: boolean;
}

export interface CouponInput {
  code: string;
  type: CouponType;
  amount: number;
  minimum_cart_amount: number;
  description?: string;
  image?: AttachmentInput;
  active_from: string;
  expire_at: string;
  language?: string;
  shop_id?: string;
}

export interface StoreNotice {
  id: string;
  translated_languages: string[];
  priority: StoreNoticePriorityType;
  notice: string;
  description?: string;
  effective_from?: string;
  expired_at: string;
  type?: string;
  is_read?: boolean;
  shops?: Shop[];
  users?: User[];
  received_by?: string;
  created_by: string;
  expire_at: string;
  created_at: string;
  creator_role: string;
  updated_at: string;
  deleted_at?: string;
  creator?: any;
}

export interface StoreNoticeInput {
  priority: string;
  notice: string;
  description?: string;
  effective_from?: string;
  expired_at: string;
  type: string;
  received_by?: string[];
}

export interface FAQs {
  id: string;
  translated_languages: string[];
  language: string;
  faq_title: string;
  slug: string;
  faq_description: string;
  shop_id?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export interface FAQsInput {
  faq_title: string;
  faq_description?: string;
  shop_id?: string;
  language?: string;
  slug?: string;
}

export interface FlashSale {
  id: string;
  title: string;
  slug: string;
  description: string;
  start_date: string;
  end_date: string;
  image?: Attachment;
  cover_image?: Attachment;
  type: string;
  rate: string;
  sale_status: boolean;
  sale_builder: any;
  language: string;
  translated_languages: string[];
  products: Product[];
  deleted_at?: string;
  created_at: string;
  updated_at: string;
}

export interface FlashSaleInput {
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  language?: string;
  slug?: string;
  image?: AttachmentInput;
  cover_image?: AttachmentInput;
  type: string;
  rate: string;
  sale_status: boolean;
  sale_builder: any;
}

export interface TermsAndConditions {
  id: string;
  translated_languages: string[];
  language: string;
  title: string;
  slug: string;
  description: string;
  shop_id?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  is_approved?: boolean;
}

export interface TermsAndConditionsInput {
  title: string;
  description?: string;
  shop_id?: string;
}

export interface StoreNoticeUserToNotifyInput {
  type: string;
}
export interface WalletPoint {
  id: number;
  amount: number;
  order_id: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  tracking_number: string;
  customer_contact: string;
  customer_name: string;
  customer_id: number;
  customer?: User;
  amount: number;
  sales_tax: number;
  total: number;
  paid_total: number;
  payment_id?: string;
  parent_id: string | null;
  payment_gateway?: string;
  coupon?: Coupon;
  discount?: number;
  wallet_point?: WalletPoint;
  delivery_fee?: number;
  delivery_time: string;
  products: Product[];
  created_at: string;
  updated_at: string;
  billing_address?: UserAddress;
  shipping_address?: UserAddress;
  translated_languages: string[];
  language: string;
  order_status: string;
  payment_status: string;
  shop_id?: string;
  shop?: Shop;
  note?: string;
  paid_at?: string | null;
  pickup_available_at?: string | null;
  preferred_pickup_time?: string | null;
  closed_at?: string | null;
  can_show_ready_for_pickup?: boolean;
  customer_status_label?: string;
  fulfillment_mode?: FulfillmentMode;
  deliveries?: OrderDelivery[];
  product_fulfillment?: ProductFulfillment;
  service_fulfillment?: ServiceFulfillment | null;
  items?: OrderItem[];
}

export interface NotificationAction {
  can_trigger: boolean;
  triggered_at: string | null;
  endpoint: string;
  method: string;
  label: string;
}

export interface NotificationTriggerResult {
  id: string;
  type?: string;
  title?: string;
  body?: string;
  created_at: string;
}

export interface NotifyLogs {
  id: string;
  receiver: string;
  sender: string;
  notify_type: string;
  notify_receiver_type: string;
  is_read: boolean;
  notify_text: string;
}

export interface VendorNotification {
  id: string;
  type: string;
  order_id: string;
  order_number: string;
  notify_tracker?: string;
  shop_id: number;
  title: string;
  body: string;
  is_read: boolean;
  read_at?: string | null;
  created_at: string;
}

export interface VendorNotificationsListResponse {
  data: VendorNotification[];
  paginator: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/** Alias used by vendor-notifications client */
export type VendorNotificationListPayload = VendorNotificationsListResponse;

export interface VendorNotificationQueryOptions {
  shop_id?: string;
  limit?: number;
  page?: number;
  unread_only?: boolean;
}

export interface ReadAllNotifyLogs {
  set_all_read: boolean;
}

export interface OrderProductPivot {
  order_quantity?: number;
  unit_price?: number;
  subtotal?: number;
  variation_option_id?: string;
}

export interface VerifyCheckoutInputType {
  amount: number;
  customer_id: string;
  products: any;
  billing_address: Address;
  shipping_address: Address;
}

export type VerifyCouponInputType = {
  code: string;
  sub_total: number;
};
export interface VerifyCouponResponse {
  is_valid: boolean;
  coupon?: Coupon;
  message?: string;
}

export interface Product {
  id: string;
  translated_languages: string[];
  shop_id: string;
  name: string;
  slug: string;
  type: Type;
  product_type: ProductType;
  max_price?: number;
  min_price?: number;
  categories: Category[];
  variations?: AttributeValue[];
  variation_options?: Variation[];
  digital_file?: DigitalFile;
  pivot?: OrderProductPivot;
  orders: Order[];
  description?: string;
  in_stock?: boolean;
  is_digital?: boolean;
  is_external?: boolean;
  is_taxable?: boolean;
  sale_price?: number;
  video?: {
    url: string;
  }[];
  sku?: string;
  gallery?: Attachment[];
  image?: Attachment;
  status?: ProductStatus;
  height?: string;
  length?: string;
  width?: string;
  price: number;
  quantity?: number;
  unit?: string;
  external_product_url?: string;
  external_product_button_text?: string;
  created_at: string;
  updated_at: string;
  ratings: number;
  in_flash_sale: boolean;
  notification_action?: NotificationAction;
}

export type ProductAiImageJobStatus =
  | 'idle'
  | 'queued'
  | 'processing'
  | 'preview_pending'
  | 'approved'
  | 'rejected'
  | 'expired'
  | 'failed';

export interface ProductAiImageGenerationStatus {
  job_id: string | null;
  status: ProductAiImageJobStatus;
  progress_percent: number;
  error_message: string | null;
  created_at: string | null;
  updated_at: string | null;
  started_at: string | null;
  finished_at: string | null;
  expires_at: string | null;
}

export interface ProductAiImageGenerationEnqueueResponse {
  job_id: string;
  status: Extract<ProductAiImageJobStatus, 'queued'>;
  progress_percent: number;
}

export interface ProductAiImageViewItem {
  url: string;
  view_type: string | null;
}

export interface ProductAiImageGenerationPreviewResponse {
  job_id: string;
  status: Extract<ProductAiImageJobStatus, 'preview_pending'>;
  progress_percent: number;
  expires_at: string | null;
  source_images: string[];
  preview_images: string[];
  /** Additive labeled items for apparel front/back preview UI. */
  source_image_items?: ProductAiImageViewItem[];
  preview_image_items?: ProductAiImageViewItem[];
  warnings?: string[];
}

export interface ProductAiImageGenerationApproveResponse {
  job_id: string;
  status: Extract<ProductAiImageJobStatus, 'approved'>;
  affected_images_count: number;
}

export interface ProductAiImageGenerationRejectResponse {
  job_id: string;
  status: Extract<ProductAiImageJobStatus, 'rejected'>;
}

export interface CreateProduct {
  name: string;
  slug: string;
  type_id: number;
  price: number;
  sale_price?: number;
  quantity?: number;
  unit: string;
  description?: string;
  categories?: number[];
  // EAV product-level attributes
  attributes?: ProductAttributeValueInput[];
  variations?: AttributeProductPivot[];
  in_stock?: boolean;
  is_taxable?: boolean;
  author_id?: string;
  digital_file?: DigitalFileInput;
  external_product_button_text?: string;
  external_product_url?: string;
  is_external?: boolean;
  manufacturer_id?: string;
  max_price?: number;
  min_price?: number;
  variation_options?: UpsertVariationsHasMany;
  video: {
    url: string;
  }[];
  sku?: string;
  gallery?: AttachmentInput[];
  image?: AttachmentInput;
  status?: ProductStatus;
  height?: string;
  length?: string;
  width?: string;
  shop_id?: string;
  in_flash_sale: boolean;
}

export interface AttributeProductPivot {
  id: string;
  price?: number;
}

export interface DigitalFileInput {
  file_name: string;
  attachment_id: string;
  id?: string;
  url: string;
}

export interface UpsertVariationsHasMany {
  delete?: string[];
  upsert?: VariationInput[];
}

export interface VariationInput {
  variant_id?: string;
  digital_file?: DigitalFileInput;
  id?: string;
  image?: AttachmentInput;
  gallery?: AttachmentInput[];
  is_digital?: boolean;
  is_disable?: boolean;
  options?: VariationOptionInput[];
  // EAV variant-level attributes (definition_code + value/enum_value_id)
  attributes?: ProductAttributeValueInput[];
  price: number;
  quantity: number;
  sale_price?: number;
  sku: number;
  title: number;
}

// EAV attribute template & value types

export interface AttributeTemplateOption {
  id: number;
  value: string;
  label: string;
  sort_order: number;
}

export interface ProductAttributeDefinition {
  id: number;
  code: string;
  name: string;
  data_type: 'string' | 'enum' | 'number' | 'boolean';
  is_variant: boolean;
  is_filterable: boolean;
  is_mandatory: boolean;
  search_weight: number;
  sort_order: number;
  options: AttributeTemplateOption[];
}

/**
 * Attribute template returned by GET product-attributes/templates/by-category/:categoryId.
 * API envelope is { code, status, message, data: AttributeTemplateResponse }; HttpClient returns data.
 */
export interface AttributeTemplateResponse {
  template_id: number;
  template_slug: string;
  template_name: string;
  /** Product-level EAV attributes (e.g. Brand, Fabric, Fit). Shown in Product Parameters section. */
  product_attributes?: ProductAttributeDefinition[];
  /** Variant dimension attributes (e.g. Size, Color). Used for variable product variations. */
  variant_attributes?: ProductAttributeDefinition[];
  /** Alias for variant dimension attributes when API sends variant_options instead. */
  variant_options?: ProductAttributeDefinition[];
}

/** Resolve variant dimension attributes from template (supports variant_options or variant_attributes from API). */
export function getVariantAttributesFromTemplate(
  template: AttributeTemplateResponse | null | undefined,
): ProductAttributeDefinition[] {
  if (!template) return [];
  return (
    template.variant_options ??
    template.variant_attributes ??
    []
  );
}

/** Response shape for GET /taxonomy (types + category trees + attribute_definitions per type) */
export interface TaxonomyResponse {
  types?: Array<{
    id: number;
    name?: string;
    slug?: string;
    categories?: unknown[];
    attribute_definitions?: ProductAttributeDefinition[];
  }>;
}

/** Response shape for GET /taxonomy/types/:typeId (category tree + attribute definitions for one type) */
export interface TaxonomyByTypeResponse {
  type?: { id: number; name?: string; slug?: string };
  categories?: unknown[];
  attribute_definitions?: ProductAttributeDefinition[];
}

export interface ClothingImportTemplateInput {
  shopId: string | number;
  categoryId?: string | number;
  segment?: string;
}

export interface ClothingImportPreviewInput {
  shopId: string | number;
  categoryId?: string | number;
  xlsx: File;
  zip: File;
  segment?: string;
  templateVersion?: string;
}

export interface ClothingImportCommitInput {
  jobId: string | number;
  idempotencyKey: string;
}

export interface ClothingImportError {
  field?: string;
  column?: string;
  message: string;
  row?: number;
  sheet?: string;
  parent_sku?: string;
  sku?: string;
  category?: string;
  code?: string;
}

export interface ClothingImportRow {
  row?: number;
  row_number?: number;
  parent_sku?: string;
  sku?: string;
  action?: 'create' | 'update' | string;
  status?: 'valid' | 'invalid' | string;
  errors?: ClothingImportError[];
}

export interface ClothingImportGroupError {
  parent_sku?: string;
  message: string;
  errors?: ClothingImportError[];
}

export interface ClothingImportCounts {
  total_rows?: number;
  valid_rows?: number;
  invalid_rows?: number;
  products_to_create?: number;
  products_to_update?: number;
  variants_to_create?: number;
  variants_to_update?: number;
  images_to_upload?: number;
  blocked_groups?: number;
}

export interface ClothingImportJob {
  id?: string | number;
  jobId?: string | number;
  job_id?: string | number;
  shop_id?: string | number;
  category_id?: string | number;
  segment?: string;
  status?: string;
  preview_token?: string;
  template_version?: string;
  counts?: ClothingImportCounts;
  summary?: ClothingImportCounts;
  rows?: ClothingImportRow[];
  row_errors?: ClothingImportRow[];
  errors?: ClothingImportError[];
  group_errors?: ClothingImportGroupError[];
  error_report_url?: string;
  report_url?: string;
  report_link?: string;
  message?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ClothingImportJobsInput {
  shopId: string | number;
}

export type ClothingImportJobsResponse =
  | ClothingImportJob[]
  | {
      data?: ClothingImportJob[];
      jobs?: ClothingImportJob[];
    };

export interface FootwearImportTemplateInput {
  shopId: string | number;
}

export interface CosmeticsImportTemplateInput {
  shopId: string | number;
}

export interface CosmeticsImportPreviewInput {
  shopId: string | number;
  xlsx: File;
  /** Optional: images are not needed yet. */
  zip?: File | null;
}

export interface CosmeticsImportCommitInput {
  jobId: string | number;
  idempotencyKey: string;
  /** Ids of the near-duplicate values the owner ticked in the preview. */
  confirmedNearDuplicates: string[];
}

export interface CosmeticsImportJobsInput {
  shopId: string | number;
}

export interface CosmeticsImportError {
  row?: number;
  parent_sku?: string;
  sku?: string;
  field?: string;
  code: string;
  message: string;
}

export interface CosmeticsImportGroupError {
  parent_sku: string;
  code: string;
  message: string;
  rows: number[];
  fields?: string[];
}

export type CosmeticsCatalogueField =
  | 'category'
  | 'sub_category'
  | 'type_of_product'
  | 'pack_type';

/** A catalogue value the import will create (or, with requires_confirmation, may create). */
export interface CosmeticsImportNewValue {
  id: string;
  field: CosmeticsCatalogueField;
  name: string;
  parent_name?: string | null;
  parent_is_new?: boolean;
  rows: number[];
  close_to?: { name: string; parentName?: string; inFile?: boolean } | null;
  requires_confirmation: boolean;
  message: string;
}

export interface CosmeticsImportInactiveMatch {
  field: CosmeticsCatalogueField;
  value: string;
  mappedTo: string;
  rows: number[];
  message: string;
}

export interface CosmeticsImportCounts {
  total_rows?: number;
  valid_rows?: number;
  invalid_rows?: number;
  products_to_create?: number;
  products_to_update?: number;
  variants_to_create?: number;
  variants_to_update?: number;
  images_to_upload?: number;
  blocked_groups?: number;
  new_categories?: number;
  new_sub_categories?: number;
  new_types_of_product?: number;
  new_pack_types?: number;
  needs_confirmation?: number;
}

export interface CosmeticsImportCommitSummary {
  products_created?: number;
  products_updated?: number;
  variants_created?: number;
  variants_updated?: number;
  images_added?: number;
  categories_created?: number;
  sub_categories_created?: number;
  types_of_product_created?: number;
  pack_types_created?: number;
}

export interface CosmeticsImportJob {
  jobId: string;
  status: string;
  current_phase?: string | null;
  counts?: CosmeticsImportCounts;
  /** The commit result once there is one, else the preview counts. */
  summary?: CosmeticsImportCounts & CosmeticsImportCommitSummary;
  errors?: CosmeticsImportError[];
  group_errors?: CosmeticsImportGroupError[];
  new_values?: CosmeticsImportNewValue[];
  near_duplicates?: CosmeticsImportNewValue[];
  inactive_matches?: CosmeticsImportInactiveMatch[];
  requires_confirmation?: string[];
  confirmed?: string[];
  message?: string;
  source_xlsx_name?: string | null;
  source_zip_name?: string | null;
  report_link?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FootwearImportPreviewInput {
  shopId: string | number;
  xlsx: File;
  zip: File;
}

export interface FootwearImportCommitInput {
  jobId: string | number;
  idempotencyKey: string;
}

export interface FootwearImportError {
  row?: number;
  sheet?: string;
  parent_sku?: string;
  sku?: string;
  category?: string;
  field?: string;
  code: string;
  message: string;
}

export interface FootwearImportCounts {
  total_rows?: number;
  valid_rows?: number;
  invalid_rows?: number;
  products_to_create?: number;
  products_to_update?: number;
  variants_to_create?: number;
  variants_to_update?: number;
  images_to_upload?: number;
  blocked_groups?: number;
}

export interface FootwearImportJob {
  id?: string | number;
  jobId?: string | number;
  job_id?: string | number;
  shop_id?: string | number;
  status?: string;
  preview_token?: string;
  template_version?: string;
  counts?: FootwearImportCounts;
  summary?: FootwearImportCounts;
  errors?: FootwearImportError[];
  row_errors?: FootwearImportError[];
  error_report_url?: string;
  report_url?: string;
  report_link?: string;
  message?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FootwearImportJobsInput {
  shopId: string | number;
}

export type FootwearImportJobsResponse =
  | FootwearImportJob[]
  | {
      data?: FootwearImportJob[];
      jobs?: FootwearImportJob[];
    };

export interface EyewearImportTemplateInput {
  shopId: string | number;
}

export interface EyewearImportPreviewInput {
  shopId: string | number;
  xlsx: File;
  zip: File;
}

export interface EyewearImportCommitInput {
  jobId: string | number;
  idempotencyKey: string;
}

export type EyewearImportError = FootwearImportError;
export type EyewearImportCounts = FootwearImportCounts;
export type EyewearImportJob = FootwearImportJob;
export type EyewearImportJobsInput = FootwearImportJobsInput;
export type EyewearImportJobsResponse = FootwearImportJobsResponse;

export interface JewelleryImportTemplateInput {
  shopId: string | number;
}

export interface JewelleryImportPreviewInput {
  shopId: string | number;
  xlsx: File;
  zip: File;
}

export interface JewelleryImportCommitInput {
  jobId: string | number;
  idempotencyKey: string;
}

export type JewelleryImportError = FootwearImportError;
export type JewelleryImportCounts = FootwearImportCounts;
export type JewelleryImportJob = FootwearImportJob;
export type JewelleryImportJobsInput = FootwearImportJobsInput;
export type JewelleryImportJobsResponse = FootwearImportJobsResponse;

export interface ProductAttributeValueInput {
  definition_code: string;
  enum_value_id?: number;
  value_string?: string;
  value_number?: number;
  value_boolean?: boolean;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  details?: string;
  image?: Attachment;
  translated_languages: string[];
  icon?: string;
  type: Type;
  products?: Product[];
  created_at?: string;
  updated_at?: string;
}

export interface CreateTagInput {
  name: string;
  type?: ConnectTypeBelongsTo;
  details?: string;
  image?: AttachmentInput;
  icon?: string;
}

export interface Author {
  bio?: string;
  born?: string;
  translated_languages: string[];
  cover_image?: Attachment;
  death?: string;
  id: string;
  image?: Attachment;
  is_approved?: boolean;
  language?: string;
  name: string;
  quote?: string;
  slug?: string;
  socials?: ShopSocials[];
  created_at?: string;
  updated_at?: string;
}

export interface CreateAuthorInput {
  bio?: string;
  born?: string;
  cover_image?: AttachmentInput;
  death?: string;
  image?: AttachmentInput;
  is_approved?: boolean;
  language?: string;
  name: string;
  quote?: string;
  shop_id?: string;
  socials?: ShopSocialInput[];
}
export interface CreateRefundPolicyInput {
  title: string;
  slug: string;
  target: string;
  status: string;
  language: string;
  description?: string;
  shop_id?: string;
}
export interface CreateRefundReasonInput {
  name: string;
  slug: string;
  language: string;
}

export interface CreateCategoryInput {
  name: string;
  slug?: string;
  language?: string;
  is_serviceable?: boolean;
  type_id?: number;
  parent_id?: number | null;
  details?: string;
  /** Sent on update; null to clear category image. */
  image_id?: number | null;
  icon?: string;
}

export type WithdrawBalanceKind = 'product' | 'service';

export interface CreateWithdrawInput {
  amount: number;
  shop_id: number;
  payment_method?: string;
  details?: string;
  note?: string;
  balance_kind?: WithdrawBalanceKind;
}

export interface ApproveWithdrawInput {
  id: string;
  /** Optional UTR / transfer reference for Mark paid */
  note?: string;
  /** @deprecated API Mark paid ignores status transitions other than approve */
  status?: WithdrawStatus | string;
}

// -> TODO: Simplify this
export interface MappedPaginatorInfo {
  currentPage: number;
  firstPageUrl: string;
  from: number;
  lastPage: number;
  lastPageUrl: string;
  links: any[];
  nextPageUrl: string | null;
  path: string;
  perPage: number;
  prevPageUrl: string | null;
  to: number;
  total: number;
  hasMorePages: boolean;
}

export interface Manufacturer {
  cover_image?: Attachment;
  created_at?: string;
  description?: string;
  translated_languages: string[];
  id: string;
  image?: Attachment;
  is_approved?: boolean;
  name: string;
  slug?: string;
  socials?: ShopSocials[];
  type: Type;
  type_id?: string;
  updated_at?: string;
  website?: string;
}

export interface ConnectProductOrderPivot {
  product_id: string;
  order_quantity?: number;
  unit_price?: number;
  subtotal?: number;
}

export interface CardInput {
  number: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  email?: string;
}

export declare type UserAddressInput = {
  country?: string;
  city?: string;
  state?: string;
  zip?: string;
  street_address?: string;
};

export interface CreateOrderStatusInput {
  name: string;
  color: string;
  serial: number;
  language?: string;
}

export interface CreateOrderInput {
  tracking_number?: string;
  customer_id: number;
  order_status?: string;
  products: ConnectProductOrderPivot[];
  amount: number;
  sales_tax?: number;
  total: number;
  paid_total: number;
  payment_id?: string;
  payment_gateway: string;
  coupon_id?: number;
  discount?: number;
  delivery_fee?: number;
  delivery_time?: string;
  card?: CardInput;
  billing_address?: UserAddressInput;
  shipping_address?: UserAddressInput;
}

export interface CreateNotifyLogsInput {
  id: string;
  receiver: string;
  sender: string;
  notify_type: string;
  notify_receiver_type: string;
  is_read: boolean;
  notify_text: string;
}

export interface CreateManufacturerInput {
  cover_image?: AttachmentInput;
  description?: string;
  image?: AttachmentInput;
  is_approved?: boolean;
  name: string;
  shop_id?: string;
  language?: string;
  socials?: ShopSocialInput[];
  type_id: string;
  website?: string;
}

export interface Withdraw {
  id?: string;
  amount?: number;
  status?: WithdrawStatus | string;
  /** Display-friendly status from API (e.g. Pending / Approved) */
  status_key?: string;
  shop_id?: number;
  shop?: Shop;
  payment_method?: string;
  details?: string;
  note?: string;
  balance_kind?: WithdrawBalanceKind;
  settlement_eta_message?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Review {
  id: number;
  user_id: number;
  product_id: number;
  rating: number;
  comment?: string;
  photos?: Attachment[];
  created_at: string;
  updated_at: string;
  positive_feedbacks_count?: number;
  negative_feedbacks_count?: number;
  product: Product;
  user: User;
  abusive_reports: AbusiveReport[];
}

export interface AbusiveReport {
  id?: number;
  user_id?: number;
  user: User[];
  model_id: number;
  model_type: string;
  message: string;
  created_at: string;
  updated_at: string;
}

export interface CreateAbuseReportInput {
  model_id: string;
  model_type: string;
  message: string;
}

export interface CreateMessageInput {
  message: string;
  id: string;
  shop_id: string;
}
export interface CreateMessageSeenInput {
  id: string;
}

export interface Tax {
  id?: string;
  name?: string;
  rate?: number;
}

export interface SettingsOptions {
  siteTitle?: string;
  siteSubtitle?: string;
  currency?: string;
  defaultAi?: string;
  useOtp?: boolean;
  useAi?: boolean;
  useGoogleMap?: boolean;
  isProductReview?: boolean;
  freeShipping?: boolean;
  contactDetails?: ContactDetails;
  minimumOrderAmount?: number;
  freeShippingAmount?: number;
  currencyToWalletRatio?: number;
  signupPoints?: number;
  maxShopDistance?: number;
  maximumQuestionLimit?: number;
  deliveryTime?: DeliveryTime[];
  logo?: Attachment;
  taxClass?: string;
  shippingClass?: string;
  seo?: SeoSettings;
  google?: GoogleSettings;
  facebook?: FacebookSettings;
  paymentGateway?: any;
  defaultPaymentGateway?: string;
  guestCheckout: boolean;
  smsEvent?: SmsEvent;
  emailEvent?: EmailEvent;
  pushNotification?: PushNotification;
  server_info?: ServerInfo;
  enableEmailForDigitalProduct?: boolean;
}

export interface ContactDetails {
  socials?: ShopSocials[];
  contact?: string;
  location?: Location;
  website?: string;
}

export interface Location {
  lat?: number;
  lng?: number;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
}

export interface LatestMessage {
  body: string;
  conversation_id: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  id: string;
}

export interface Conversations {
  id: string;
  created_at: string;
  updated_at: string;
  shop_id: number;
  unseen?: boolean;
  user_id: string;
  user: User;
  shop: Shop;
  latest_message: LatestMessage;
}

export interface Message extends LatestMessage {
  conversation: Conversations;
}

export interface ShopSocials {
  icon?: string;
  url?: string;
}

export interface FacebookSettings {
  appId?: string;
  isEnable?: boolean;
  pageId?: string;
}

export interface GoogleSettings {
  isEnable?: boolean;
  tagManagerId?: string;
}

export type SeoSettings = {
  canonicalUrl?: string;
  metaDescription?: string;
  metaTags?: string;
  metaTitle?: string;
  ogDescription?: string;
  ogImage?: Attachment;
  ogTitle?: string;
  twitterCardType?: string;
  twitterHandle?: string;
};

export interface Settings {
  id: string;
  language: string;
  options: SettingsOptions;
}

export interface PromoPopupFormValues {
  image?: Attachment;
  title?: string;
  description?: string;
  popUpDelay?: number;
  popUpExpiredIn?: number;
  isPopUpNotShow?: boolean;
  popUpNotShow?: {
    title?: string;
    popUpExpiredIn?: number;
  };
}

export interface SettingsInput {
  language?: string;
  options?: SettingsOptionsInput;
}

export interface Tax {
  id?: string;
  name?: string;
  rate?: number;
  is_global?: boolean;
  country?: string;
  state?: string;
  zip?: string;
  city?: string;
  priority?: number;
  on_shipping?: boolean;
}

export interface TaxInput {
  name?: string;
  rate?: number;
  is_global?: boolean;
  country?: string;
  state?: string;
  zip?: string;
  city?: string;
  priority?: number;
  on_shipping?: boolean;
}

export interface Shipping {
  id?: string;
  name?: string;
  amount?: number;
  is_global?: boolean;
  type?: ShippingType;
}

export interface ShippingInput {
  name: string;
  amount: number;
  is_global?: boolean;
  type: ShippingType;
}

export interface ShippingUpdateInput {
  name?: string;
  amount?: number;
  is_global?: boolean;
  type?: ShippingType;
}

export interface SeoSettingsInput {
  metaTitle?: string;
  metaDescription?: string;
  metaTags?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: AttachmentInput;
  twitterHandle?: string;
  twitterCardType?: string;
}

export interface GoogleSettingsInput {
  isEnable?: boolean;
  tagManagerId?: string;
}

export interface FacebookSettingsInput {
  isEnable?: boolean;
  appId?: string;
  pageId?: string;
}

export interface SettingsOptions {
  siteTitle?: string;
  siteSubtitle?: string;
  currency?: string;
  defaultAi?: string;
  paymentGateway?: any;
  defaultPaymentGateway?: string;
  useOtp?: boolean;
  useAi?: boolean;
  contactDetails?: ContactDetails;
  minimumOrderAmount?: number;
  currencyToWalletRatio?: number;
  signupPoints?: number;
  maxShopDistance?: number;
  maximumQuestionLimit?: number;
  deliveryTime?: DeliveryTime[];
  logo?: Attachment;
  collapseLogo?: Attachment;
  taxClass?: string;
  shippingClass?: string;
  seo?: SeoSettings;
  google?: GoogleSettings;
  facebook?: FacebookSettings;
  useEnableGateway?: boolean;
  currencyOptions?: SettingCurrencyOptions;
  guestCheckout: boolean;
  smsEvent?: SmsEvent;
  emailEvent?: EmailEvent;
  pushNotification?: PushNotification;
  server_info?: ServerInfo;
  enableTerms?: boolean;
  enableCoupons?: boolean;
  maintenance: Maintenance;
  isUnderMaintenance: boolean;
  enableEmailForDigitalProduct?: boolean;
  isPromoPopUp?: boolean;
  promoPopup?: PromoPopupFormValues;
  reviewSystem?: string;
  useGoogleMap?: boolean;
  isProductReview?: boolean;
  freeShipping?: boolean;
  freeShippingAmount?: number;
  isMultiCommissionRate?: boolean;
}

// *************** OLD Code ***************
// export interface SettingsOptions {
//   siteTitle?: string;
//   siteSubtitle?: string;
//   currency?: string;
//   defaultAi?: string;
//   useOtp?: boolean;
//   useAi?: boolean;
//   useGoogleMap?: boolean;
//   isProductReview?: boolean;
//   freeShipping?: boolean;
//   contactDetails?: ContactDetails;
//   minimumOrderAmount?: number;
//   freeShippingAmount?: number;
//   currencyToWalletRatio?: number;
//   signupPoints?: number;
//   maxShopDistance?: number;
//   maximumQuestionLimit?: number;
//   deliveryTime?: DeliveryTime[];
//   logo?: Attachment;
//   taxClass?: string;
//   shippingClass?: string;
//   seo?: SeoSettings;
//   google?: GoogleSettings;
//   facebook?: FacebookSettings;
//   paymentGateway?: any;
//   defaultPaymentGateway?: string;
//   guestCheckout: boolean;
//   smsEvent?: SmsEvent;
//   emailEvent?: EmailEvent;
//   pushNotification?: PushNotification;
//   server_info?: ServerInfo;
// }

export interface Maintenance {
  image: Attachment;
  title: string;
  description: string;
  start: string;
  until: string;
  isUnderMaintenance: boolean;
}

export interface ServerInfo {
  max_execution_time?: string;
  max_input_time?: string;
  memory_limit?: string;
  post_max_size?: number;
  upload_max_filesize?: number;
}

export interface SettingsOptionsInput {
  siteTitle?: string;
  siteSubtitle?: string;
  currency?: string;
  useOtp?: boolean;
  useAi?: boolean;
  defaultAi?: any;
  freeShipping?: boolean;
  useCashOnDelivery?: boolean;
  paymentGateway?: any;
  defaultPaymentGateway?: string;
  contactDetails?: ContactDetailsInput;
  minimumOrderAmount?: number;
  freeShippingAmount?: number;
  currencyToWalletRatio?: number;
  signupPoints?: number;
  maxShopDistance?: number;
  maximumQuestionLimit?: number;
  deliveryTime?: DeliveryTimeInput[];
  logo?: AttachmentInput;
  taxClass?: string;
  shippingClass?: string;
  seo?: SeoSettingsInput;
  google?: GoogleSettingsInput;
  facebook?: FacebookSettingsInput;
  currencyOptions?: SettingCurrencyOptions;
  useEnableGateway?: boolean;
  guestCheckout?: boolean;
  smsEvent?: SmsEvent;
  emailEvent?: EmailEvent;
  pushNotification?: PushNotification;
  server_info?: ServerInfo;
  useGoogleMap?: boolean;
  enableTerms?: boolean;
  enableCoupons?: boolean;
  isProductReview?: boolean;
  enableEmailForDigitalProduct?: boolean;
  isPromoPopUp?: boolean;
  promoPopup?: PromoPopupFormValues;
  enableReviewPopup?: boolean;
  reviewSystem?: string;
}

export interface SmsEvent {
  admin?: SmsAdminEvent;
  vendor?: SmsVendorEvent;
  customer?: SmsCustomerEvent;
}

export interface PushNotification {
  all?: PushNotificationEvent;
}

export interface PushNotificationEvent {
  storeNotice?: boolean;
  order?: boolean;
  message?: boolean;
}

export interface SmsAdminEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}

export interface SmsCustomerEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}

export interface SmsVendorEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}

export interface EmailEvent {
  admin?: EmailAdminEvent;
  vendor?: EmailVendorEvent;
  customer?: EmailCustomerEvent;
}
export interface EmailAdminEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}
export interface EmailCustomerEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}
export interface EmailVendorEvent {
  createOrder?: boolean;
  deliverOrder?: boolean;
  cancelOrder?: boolean;
  statusChangeOrder?: boolean;
  refundOrder?: boolean;
}

export interface DeliveryTime {
  description?: string;
  title?: string;
}

export interface DeliveryTimeInput {
  title?: string;
  description?: string;
}

export interface ContactDetailsInput {
  socials?: ShopSocialInput[];
  contact?: string;
  location?: LocationInput;
  website?: string;
  emailAddress?: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
  shop_id?: number;
  /** Role: "Customer" | "Store owner". Default "Customer". */
  permission?: string;
}

export interface ChangePasswordInput {
  oldPassword: string;
  newPassword: string;
}

export interface ForgetPasswordInput {
  email: string;
}

export interface VerifyForgetPasswordTokenInput {
  token: string;
  rid: string;
}

export interface ResetPasswordInput {
  token: string;
  rid: string;
  password: string;
}

export declare interface MakeAdminInput {
  user_id: string;
}

export interface BlockUserInput {
  id: number;
}

export interface WalletPointsInput {
  customer_id: string;
  points: number;
}
export interface KeyInput {
  license_key: string;
}

export declare type AddStaffInput = {
  email: string;
  password: string;
  name: string;
  shop_id: number;
};

export declare type ApproveShopInput = {
  id: string;
  admin_commission_rate: number;
  isCustomCommission: boolean;
};
export declare type TransferShopOwnershipInput = {
  shop_id: string | number;
  vendor_id: string | number;
  message?: string;
};

export interface LocationInput {
  lat?: number;
  lng?: number;
  street_number?: string;
  route?: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
}

export interface shopMaintenanceInput {
  image: Attachment;
  title: string;
  description: string;
  start: Date;
  until: Date;
}

export interface ShopSettingsInput {
  socials?: ShopSocialInput[];
  contact?: string;
  location?: LocationInput;
  website?: string;
  serviceSchedule?: ServiceScheduleEntry[];
  isShopUnderMaintenance?: string;
  shopMaintenance: shopMaintenanceInput;
}

export interface ShopInput {
  name: string;
  slug?: string;
  description?: string;
  cover_image?: AttachmentInput;
  logo?: AttachmentInput;
  /** Sent on update; attachment id or null. */
  cover_image_id?: number | null;
  /** Sent on create/update; video_uploads id from POST /attachments/videos, or null to remove. */
  cover_video_id?: number | null;
  /** Sent on update; attachment id or null. */
  logo_id?: number | null;
  is_serviceable?: boolean;
  address?: UserAddressInput;
  settings?: ShopSettingsInput;
  timings?: { open: string; close: string };
  categories?: Category[];
  balance?: BalanceInput;
}

export declare type Question = {
  id: string;
  user_id: number;
  product_id: number;
  shop_id: number;
  question?: string;
  answer: string;
  created_at: string;
  updated_at: string;
  positive_feedbacks_count?: number;
  negative_feedbacks_count?: number;
  product: Product;
  user: User;
};

export interface TypeSettingsBannerInput {
  title?: string;
  description?: string;
  image: AttachmentInput;
}

export interface TypeSettingsInput {
  isHome?: boolean;
  layoutType?: string;
  productCard?: string;
  promotional_sliders?: Array<{ original: string; thumbnail: string; id?: string }>;
  banners?: TypeSettingsBannerInput[];
  bestSelling: {
    enable?: boolean;
    title?: string;
  };
  popularProducts: {
    enable?: boolean;
    title?: string;
  };
  category: {
    enable?: boolean;
    title?: string;
  };
  handpickedProducts: {
    enable?: boolean;
    title?: string;
    products?: Product[];
    enableSlider?: boolean;
  };
  newArrival: {
    enable?: boolean;
    title?: string;
  };
  authors: {
    enable?: boolean;
    title?: string;
  };
  manufactures: {
    enable?: boolean;
    title?: string;
  };
}

export interface ReplyQuestion {
  question?: string;
  answer: string;
}

export interface TypeSettings {
  isHome?: boolean;
  layoutType?: string;
  productCard?: string;
  promotional_sliders?: Array<{ original: string; thumbnail: string }>;
  banners?: TypeSettingsBanner[];
  /** Video URLs (returned under settings by API; also sent at type root on create/update) */
  video?: TypeVideoItem[];
  bestSelling: {
    enable?: boolean;
    title?: string;
  };
  popularProducts: {
    enable?: boolean;
    title?: string;
  };
  category: {
    enable?: boolean;
    title?: string;
  };
  handpickedProducts: {
    enable?: boolean;
    title?: string;
    products?: Product[];
    enableSlider?: boolean;
  };
  newArrival: {
    enable?: boolean;
    title?: string;
  };
  authors: {
    enable?: boolean;
    title?: string;
  };
  manufactures: {
    enable?: boolean;
    title?: string;
  };
}

export interface UserAddressUpsertInput {
  title: string;
  default?: boolean;
  address: UserAddressInput;
  type: string;
}
export interface Refund {
  id: number;
  amount: number;
  status: string;
  title?: string;
  description?: string;
  images?: Attachment;
  order_id?: Order;
  customer_id?: User;
  refund_policy_id?: number;
}

export interface RefundPolicy {
  id: string;
  title: string;
  slug: string;
  target: string;
  status: string;
  description?: string;
  language: string;
  shop_id?: string;
  shop?: Shop;
  refunds?: Refund[];
  translated_languages: Array<string>;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}
export interface RefundReason {
  id: string;
  name: string;
  slug: string;
  language: string;
  translated_languages: Array<string>;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}

export interface SocialInput {
  type?: string;
  link?: string;
}

export interface UserProfileInput {
  id: string;
  avatar?: AttachmentInput;
  bio?: string;
  socials?: SocialInput[];
  contact?: string;
}

export interface CategoryQueryOptions extends QueryOptions {
  type: string;
  name: string;
  parent: number | string | null;
  self: string;
  /** Filter by type id (backend GET /categories); when set, backend can filter by type_id directly */
  type_id?: number;
  /** Filter by serviceability (backend GET /categories) */
  is_serviceable?: boolean;
}

export interface ConversationQueryOptions extends QueryOptions {
  search?: string;
}

export interface TagQueryOptions extends QueryOptions {
  type: string;
  name: string;
  parent: number | null;
}

export interface InvoiceTranslatedText {
  subtotal: string;
  discount: string;
  tax: string;
  delivery_fee: string;
  total: string;
  products: string;
  quantity: string;
  invoice_no: string;
  date: string;
}

export interface GenerateInvoiceDownloadUrlInput {
  order_id: string;
  translated_text?: InvoiceTranslatedText;
  is_rtl: boolean;
}

export interface AttributeQueryOptions extends QueryOptions {
  type: string;
  name: string;
  shop_id: string;
}

export interface AttributeValueQueryOptions extends QueryOptions {
  type: string;
  name: string;
}

export interface TaxQueryOptions extends QueryOptions {
  name: string;
}

export interface ShippingQueryOptions extends QueryOptions {
  name: string;
}

export interface AuthorQueryOptions extends QueryOptions {
  type: string;
  name: string;
  is_approved?: boolean;
}
export interface RefundPolicyQueryOptions extends QueryOptions {
  title: string;
  target: string;
  status: string;
}
export interface RefundReasonQueryOptions extends QueryOptions {
  name: string;
}

export interface TypeQueryOptions extends QueryOptions {
  name: string;
  text?: string;
  search?: string;
}

export interface AnalyticsQueryOptions extends QueryOptions {
  days?: number;
}

export interface ProductQueryOptions extends QueryOptions {
  type: string;
  name: string;
  categories: string;
  tags: string;
  author: string;
  price: string;
  status: string;
  is_active: string;
  shop_id: string;
  min_price: string;
  max_price: string;
  rating: string;
  question: string;
  user_id: string;
  flash_sale_builder: boolean;
  product_type: string;
  searchedByUser: string;
  /** Filter by product type id (backend GET /products, GET /draft-products) */
  type_id?: number;
  /** Filter by category id (backend GET /products, GET /draft-products) */
  category_id?: number;
  /** When true, include products in subcategories (backend GET /products, GET /draft-products) */
  include_subcategories?: boolean;
}

// Service Offerings (Vendor Services)

export type ServiceOfferingStatus = 'active' | 'inactive' | 'draft' | string

export interface ServiceOfferingAttributeValueInput {
  definition_code: string
  enum_value_id?: number
  value_string?: string
  value_number?: number
  value_boolean?: boolean
}

export interface ServiceOffering {
  id: string
  shopId?: number
  typeId?: number
  offeringTypeId?: number
  serviceCategoryId?: number
  name: string
  slug?: string
  description?: string
  basePrice?: string | number
  salePrice?: string | number
  currency?: string
  durationMinutes?: number
  status?: ServiceOfferingStatus
  sortOrder?: number
  image?: Attachment
  gallery?: Attachment[]
  attributes?: ServiceOfferingAttributeValueInput[]
  // optional relations when backend includes them
  shop?: Shop
  type?: Type
  serviceCategory?: ServiceCategory
  notification_action?: NotificationAction
}

export interface CreateServiceOfferingInput {
  shop_id: number
  type_id: number
  offering_type_id: number
  name: string
  slug?: string
  description?: string
  base_price?: number
  sale_price?: number
  currency?: string
  duration_minutes?: number
  service_location_id?: number | null
  service_category_id?: number | null
  metadata?: Record<string, unknown>
  status?: ServiceOfferingStatus
  sort_order?: number
  image?: AttachmentInput
  gallery?: AttachmentInput[]
  attributes?: ServiceOfferingAttributeValueInput[]
}

export interface ServiceOfferingQueryOptions extends QueryOptions {
  shop_id?: number | string
  type_id?: number | string
  service_location_id?: number
  service_category_id?: number
  offering_type_id?: number
  status?: string
  search?: string
  orderBy?: string
  sortedBy?: string
}

export interface ServiceOfferingPaginator
  extends PaginatorInfo<ServiceOffering> {}

export interface ServiceCategory {
  id: number
  name: string
  slug?: string | null
  parentId?: number | null
  path?: string | null
  level?: number
  sortOrder?: number
  isActive?: boolean
  isServiceable?: boolean
  createdAt?: string
  updatedAt?: string
  parent?: ServiceCategory | null
  children?: ServiceCategory[]
}

export interface CreateServiceCategoryInput {
  name: string
  slug?: string
  parent_id?: number | null
  sort_order?: number
  is_active?: boolean
  is_serviceable?: boolean
}

export interface ServiceCategoryQueryOptions {
  limit?: number
  page?: number
  parent_id?: number
  search?: string
  /** Filter by serviceability (backend GET /service-categories) */
  is_serviceable?: boolean
  /** Filter by active flag (backend GET /service-categories) */
  is_active?: boolean
}

/** Nested list payload from GET /service-categories (before normalizing to PaginatorInfo) */
export interface ServiceCategoryListPayload {
  data: ServiceCategory[]
  paginator: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface ServiceCategoryPaginator
  extends PaginatorInfo<ServiceCategory> {}

export interface UserQueryOptions extends QueryOptions {
  name: string;
  search?: string;
  is_active?: boolean;
  shop_id: string | number;
  exclude: string | number;
}

export interface ManufacturerQueryOptions extends QueryOptions {
  shop_id: string;
  name: string;
  is_approved: boolean;
  type: string;
}

export interface OrderStatusQueryOptions extends QueryOptions {
  name: string;
}

export interface StaffQueryOptions extends Omit<QueryOptions, 'language'> {
  shop_id: string;
}

export interface WithdrawQueryOptions extends Omit<QueryOptions, 'language'> {
  name: string;
  shop_id: string;
  parent: number | null;
}

export interface OrderQueryOptions extends QueryOptions {
  type: string;
  name: string;
  shop_id: string;
  tracking_number: string;
  refund_reason: string;
  with: string;
}

export interface NotifyLogsQueryOptions extends QueryOptions {
  notify_type: string;
  notify_receiver_type?: string;
  sender?: string;
  receiver: string;
  set_all_read?: boolean;
  is_read?: boolean;
}

export interface CouponQueryOptions extends QueryOptions {
  code: string;
  shop_id: string;
}
export interface StoreNoticeQueryOptions extends QueryOptions {
  notice: string;
  shops: string;
  'users.id': string;
}

export interface FAQsQueryOptions extends QueryOptions {
  faq_title: string;
  shop_id: string;
}

export interface FlashSaleQueryOptions extends QueryOptions {
  title?: string;
  shop_id?: string;
  slug?: string;
  request_from?: string;
}

export interface TermsAndConditionsQueryOptions extends QueryOptions {
  title: string;
  shop_id: string;
  is_approved?: boolean;
}

export interface VendorQueryOptionsType extends QueryOptionsType {
  is_active?: boolean;
}

export interface MessageQueryOptions extends QueryOptions {
  slug: string;
}

export interface QuestionQueryOptions extends Omit<QueryOptions, 'language'> {
  name: string;
  type: string;
  shop_id: string;
  product_id: number;
  answer: string;
}

export interface ReviewQueryOptions extends Omit<QueryOptions, 'language'> {
  name: string;
  type: string;
  shop_id: string;
  product_id: number;
}

export interface ShopQueryOptions extends Omit<QueryOptions, 'language'> {
  name: string;
  parent: number | null;
  is_active?: boolean;
}

export interface GoogleMapLocation {
  //@ts-ignore
  lat?: number;
  //@ts-ignore
  lng?: number;
  street_number?: string;
  route?: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
  placeName?: string;
}
export interface SettingCurrencyOptions {
  formation?: any;
  fractions?: number;
}

export interface GenerateDescriptionInput {
  prompt: string;
}

export interface ItemProps {
  id: number;
  title: string;
}

export interface ShopCounts {
  total: number;
  active: number;
  inactive: number;
}

export interface ShopPaginator extends PaginatorInfo<Shop> {
  counts?: ShopCounts;
}

export interface WithdrawPaginator extends PaginatorInfo<Withdraw> {}

export interface UserPaginator extends PaginatorInfo<User> {}

export interface LicensedDomainPaginator extends PaginatorInfo<Domain> {}

export interface QuestionPaginator extends PaginatorInfo<Question> {}

export interface StaffPaginator extends PaginatorInfo<User> {}

export interface OrderPaginator extends PaginatorInfo<Order> {}

export interface NotifyLogsPaginator extends PaginatorInfo<NotifyLogs> {}

export interface CouponPaginator extends PaginatorInfo<Coupon> {}

export interface StoreNoticePaginator extends PaginatorInfo<StoreNotice> {}

export interface FAQsPaginator extends PaginatorInfo<FAQs> {}

export interface FlashSalePaginator extends PaginatorInfo<FlashSale> {}

export interface TermsAndConditionsPaginator
  extends PaginatorInfo<TermsAndConditions> {}

export interface ProductPaginator extends PaginatorInfo<Product> {}

export interface CategoryPaginator extends PaginatorInfo<Category> {}

export interface TaxPaginator extends PaginatorInfo<Tax> {}

export interface ReviewPaginator extends PaginatorInfo<Review> {}

export interface TagPaginator extends PaginatorInfo<Tag> {}

export interface AttributePaginator extends PaginatorInfo<Attribute> {}

export interface AttributeValuePaginator
  extends PaginatorInfo<AttributeValue> {}

export interface ShippingPaginator extends PaginatorInfo<Shipping> {}

export interface AuthorPaginator extends PaginatorInfo<Author> {}

export interface RefundPolicyPaginator extends PaginatorInfo<RefundPolicy> {}

export interface RefundReasonPaginator extends PaginatorInfo<RefundReason> {}

export interface ManufacturerPaginator extends PaginatorInfo<Manufacturer> {}

export interface OrderStatusPaginator extends PaginatorInfo<OrderStatus> {}

export interface ConversionPaginator extends PaginatorInfo<Conversations> {}

export interface MessagePaginator extends PaginatorInfo<Message> {}

export interface FlashSaleProductsRequest {
  id: string;
  title: string;
  flash_sale_id: string;
  requested_product_ids: Product[];
  request_status: string;
  note: string;
  deleted_at?: string;
  created_at: string;
  updated_at: string;
  flash_sale: FlashSale;
}

export interface FlashSaleProductsRequestInput {
  title: string;
  flash_sale_id: string;
  // requested_product_ids: Product[];
  note?: string;
  language?: string;
}

export interface FlashSaleProductsRequestQueryOptions extends QueryOptions {
  title?: string;
  requested_product_ids?: Product[];
  request_status?: string;
  shop_id?: string;
}

export interface FlashSaleRequestedProductsQueryOptions
  extends ProductQueryOptions {
  vendor_request_id: string;
}

export interface FlashSaleProductsRequestPaginator
  extends PaginatorInfo<FlashSaleProductsRequest> {}

export interface MessagePaginator extends PaginatorInfo<Message> {}

export type MaintenanceFormValues = {
  isUnderMaintenance: boolean;
  maintenance: {
    image: Attachment;
    title: string;
    description: string;
    start: string;
    until: string;
    isOverlayColor: boolean;
    overlayColor: string;
    buttonTitleOne: string;
    buttonTitleTwo: string;
    overlayColorRange: string;
    newsLetterTitle: string;
    newsLetterDescription: string;
    aboutUsTitle: string;
    aboutUsDescription: string;
    contactUsTitle: string;
  };
};

export interface CommissionItem {
  id?: string;
  level: string;
  sub_level: string;
  description: string;
  min_balance: number;
  max_balance: number;
  commission: number;
  image: AttachmentInput;
}

export interface PurposeItem {
  title?: string;
  description?: string;
}

export interface SellingStepsItem {
  title?: string;
  description?: string;
}

export interface SellerFaqItem {
  title?: string;
  description?: string;
}

export interface Showcase {
  title: string;
  description: string;
  buttonName: string;
  buttonLink: string;
  button2Name: string;
  button2Link: string;
  image: AttachmentInput;
}

export interface BusinessPurposeItem {
  id?: string;
  description: string;
  title: string;
  icon: {
    value: string;
  };
}

export interface SellingStepItem{
  id?: string;
  description: string;
  title: string;
  image?: Attachment;
}

export interface BecomeSeller {
  language: string;
  page_options: {
    page_options: BecomeSellerOptions;
  };
  commissions: CommissionItem[];
}

export interface BecomeSellerOptions {
  banner: Attachment;
  sellingStepsTitle: string;
  sellingStepsDescription: string;
  sellingStepsItem: SellingStepItem[];
  purposeTitle: string;
  purposeDescription: string;
  purposeItems: BusinessPurposeItem[];
  commissionTitle: string;
  commissionDescription: string;
  faqTitle: string;
  faqDescription: string;
  faqItems: { description: string; title: string }[];
}

export interface UserStory {
  title: string;
  description: string;
  link: string;
  thumbnail: string;
}

export interface BecomeSellerOptionsInput {
  banner: {
    image: AttachmentInput;
    title: string;
    newsTickerTitle?: string;
    newsTickerURL?: string;
    description: string;
    button1Name?: string;
    button1Link?: string;
    button2Name?: string;
    button2Link?: string;
  };
  sellingStepsTitle: string;
  sellingStepsDescription: string;
  sellingStepsItem: SellingStepItem[];
  purposeTitle: string;
  purposeDescription: string;
  purposeItems: BusinessPurposeItem[];
  commissionTitle: string;
  commissionDescription: string;
  faqTitle: string;
  faqDescription: string;
  faqItems: { description: string; title: string }[];
  isMultiCommissionRate: boolean;
  defaultCommissionDetails?: string;
  defaultCommissionRate: number;
  dashboard: Showcase;
  sellerOpportunity: Showcase;
  guidelineTitle: string;
  guidelineDescription: string;
  guidelineItems: {
    title: string;
    link?: string;
  }[];
  userStoryTitle: string;
  userStoryDescription?: string;
  userStories: UserStory[];
  contact: {
    title: string;
    description: string;
  };
}

export interface BecomeSellerInput {
  language?: string;
  page_options: BecomeSellerOptionsInput;
  commissions: CommissionItem[];
}

export enum OwnerShipTransferStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface OwnershipTransfer {
  created_by: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  id: string | number;
  transaction_identifier: string;
  previous_owner: User;
  current_owner: User;
  message?: string;
  status: string;
  shop: Shop;
  refund_info?: Refund[];
  withdrawal_info?: Withdraw[];
  order_info: TodayTotalOrderByStatus;
  balance_info: Balance;
}

export interface OwnershipTransferInput {
  id: string;
  transaction_identifier: string;
  from: string;
  shop_id: string;
  to: string;
  message: string;
  created_by: string;
  status: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
}

export interface OwnershipTransferPaginator
  extends PaginatorInfo<OwnershipTransfer> {}

export interface OwnershipTransferQueryOptions extends QueryOptions {
  transaction_identifier?: string;
  shop_id?: string;
  status?: string;
  type?: string;
  from?: string;
  to?: string;
}

export interface StickerCardProps {
  titleTransKey: string;
  icon?: JSX.Element;
  color?: string;
  price?: string | number;
  indicator?: 'up' | 'down';
  indicatorText?: string;
  note?: string;
  link?: string;
  linkText?: string;
  iconClassName?: string;
  subtitleTransKey?: string;
  iconBgStyle?: { [key: string]: string };
}

export interface OrderStickerCardProps extends StickerCardProps {
  key:
    | 'pending'
    | 'processing'
    | 'complete'
    | 'cancelled'
    | 'refunded'
    | 'failed'
    | 'localFacility'
    | 'outForDelivery'
    | 'total_earnings'
    | 'current_balance'
    | 'admin_commission_rate'
    | 'withdrawn_amount';
}
