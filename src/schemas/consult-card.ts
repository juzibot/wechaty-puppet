export enum ConsultCardType {
  TextLink = 1,
  ImageLink = 2,
  QuestionList = 3,
  PhoneCall = 4,
  PhoneCollection = 5,
  LeadsCard = 6,
}

export enum LeadsCardStyleType {
  NoImage = 1,
  SmallImage = 2,
  TopImage = 3,
  Quote = 4,
}

export interface LeadsCardPriceItem {
  priceType: string             // 价格名称，如「到手价」
  priceValue: string            // 价格，素材侧不带 ¥，消息侧可能带 ¥
}

export interface LeadsCardInfo {
  styleType: LeadsCardStyleType
  buttonDesc: string            // 按钮文案
  bottomDesc?: string           // 底部提示，仅消息侧有
  imageDesc?: string            // 小图卡配文 / 报价卡商品名
  sellingPoints?: string[]      // 卖点
  priceItems?: LeadsCardPriceItem[] // 报价卡价格项
}

export enum ConsultCardStatus {
  PENDING = 0,
  VALID = 1
}

export interface IMComponent {
  type: string
  componentId: string
  componentName: string
  extra: string
}

export interface ConsultCardAction {
  name: string                 // 操作名称
  actionType: number           // 操作类型：2-跳转等
  imComponent?: IMComponent
}

export interface ConsultCardPayload {
  id: string                    // 卡片 ID
  cardType: ConsultCardType     // 卡片类型：1-文字链接；5-电话收集等
  name: string                  // 卡片名称
  content: string               // 卡片内容
  status: ConsultCardStatus     // 卡片状态
  statusMsg: string             // 状态消息
  actions?: ConsultCardAction[] // 卡片操作
  leadsInfo?: LeadsCardInfo     // 留资卡（cardType=6）样式信息
  imageUri?: string             // 留资卡图片 uri
  imageUrl?: string             // 留资卡图片签名地址，有过期时间
}

export interface QuestionListPayload {
  title: string
  questions: string[]
}

export interface ConsultCardListRequest {
  cardType: ConsultCardType  // 卡片类型：1-文字链接；5-电话收集等
  status?: ConsultCardStatus // 卡片状态
  ids?: string[]             // 指定查询的卡片ID列表
  page: number               // 页码（从1开始）
  pageSize: number           // 每页数量（最多50）
}

export interface ConsultCardListResponse {
  total: number
  cards: ConsultCardPayload[]
}

export interface PremiumOnlineAppointmentCardPayload {
  componentId: string       // 组件ID
  titleImage: string        // 头图
  createTime: number        // 创建时间，单位：秒
  title: string             // 标题
  subTitle: string          // 子标题
  cardType: string          //
  url: string                // 跳转链接
  commentContent?: string   // 评论文本内容（小红书分享笔记评论卡 cardType='shareComment' 专用）
  authorNickname?: string   // 作者昵称（小红书笔记卡 cardType='post' 与分享笔记评论卡 'shareComment'）
  authorAvatar?: string     // 作者头像（小红书笔记卡 cardType='post' 专用）
}

export interface PremiumOnlineAppointmentCardSendPayload {
  cardType: string
  componentId: string       // 组件ID
}

export interface PremiumOnlineAppointmentCardListRequest {
  cardType: string
  page: number             // 页码（从1开始）
  pageSize: number         // 每页数量（最多50）
}

export interface PremiumOnlineAppointmentCardListResponse {
  total: number
  tools: PremiumOnlineAppointmentCardPayload[]
}

export enum ConsultCardComponentType {
  PremiumOnlineAppointmentCard    = 1,
  LeadCommodityCard               = 2,
  InvestmentFranchiseCard         = 3,
  PostSaleOrderCard               = 4,
  POICard                         = 5,
  PhoneCollectionCard             = 6,
  PhoneCollectionWithOneClickCard = 8,
}

export enum ConsultCardMsgType {
  PremiumOnlineAppointmentCard    = 16,
  PhoneCollectionWithOneClickCard = 20,
  LeadCommodityCard               = 21,
  POICard                         = 22,
  InvestmentFranchiseCard         = 23,
  PostSaleOrderCard               = 24,
  PhoneCollectionCard             = 25,
}
