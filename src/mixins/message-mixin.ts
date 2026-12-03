import {
  type FileBoxInterface,
  FileBox,
}                     from 'file-box'

import type {
  ImageType,
}                                 from '../schemas/image.js'
import type {
  MessagePayload,
  MessagePayloadFilterFunction,
  MessageQueryFilter,
  MessageType,
  MessageSendTextOptions,
  MessageBroadcastTargets,
  BroadcastStatus,
  BroadcastTargetStatus,
}                                 from '../schemas/message.js'
import type {
  UrlLinkPayload,
}                                 from '../schemas/url-link.js'
import type {
  MiniProgramPayload,
}                                 from '../schemas/mini-program.js'
import type {
  LocationPayload,
}                                 from '../schemas/location.js'
import type {
  VoiceTextPayload,
}                                 from '../schemas/voice.js'
import type {
  PostPayload,
}                                 from '../schemas/post.js'

import type { PuppetSkeleton }    from '../puppet/puppet-skeleton.js'
import { DirtyType }              from '../schemas/dirty.js'

import type { CacheMixin }        from './cache-mixin.js'
import {
  type SayablePayload,
  sayableTypes,
}                                 from '../schemas/sayable.js'
import type { ChannelPayload } from '../schemas/channel.js'
import type { ChannelCardPayload } from '../schemas/channel-card.js'
import type {
  ConsultCardPayload,
  PremiumOnlineAppointmentCardPayload,
  PremiumOnlineAppointmentCardSendPayload,
  QuestionListPayload,
} from '../schemas/consult-card.js'
import type { CallRecordPayload } from '../schemas/call.js'
import type { ChatHistoryPayload } from '../schemas/chat-history.js'
import type { WxxdProductPayload } from '../schemas/wxxd-product.js'
import type { WxxdOrderPayload } from '../schemas/wxxd-order.js'
import type { EmailPayload } from '../schemas/email.js'

const filebox = (filebox: string | FileBoxInterface) => typeof filebox === 'string' ? FileBox.fromJSON(filebox) : filebox

type MessageBatchSendResponse = {
  results: Array<{
    conversationId: string,
    error?: string,
    id?: string,
  }>,
}

const messageMixin = <MinxinBase extends typeof PuppetSkeleton & CacheMixin>(baseMixin: MinxinBase) => {

  abstract class MessageMixin extends baseMixin {

    constructor (...args: any[]) {
      super(...args)
      this.log.verbose('PuppetMessageMixin', 'constructor()')
    }

    /**
     *
     * Conversation
     *
     */
    abstract conversationReadMark (conversationId: string, hasRead?: boolean) : Promise<void | boolean>
    abstract endConversation(conversationId: string): Promise<void>

    /**
    *
    * Message
    *
    */
    abstract messageContact                       (messageId: string)                       : Promise<string>
    /**
     * `index` selects the N-th attachment of an Email message (see messageEmail).
     * Omitting it preserves the original single-file semantics, so existing
     * puppet implementations that accept only `messageId` remain valid.
     */
    abstract messageFile                          (messageId: string, index?: number)       : Promise<FileBoxInterface>
    abstract messageImage                         (messageId: string, imageType: ImageType) : Promise<FileBoxInterface>
    /**
     * Second-request accessor for a voice message's audio file.
     *
     * Sibling of messageImage/messageFile: the message is synced first, the
     * voice file (e.g. a `.silk` FileBox) is fetched on demand here.
     *
     * Implementations that do not support voice second-request should
     * `throw throwUnsupportedError()` (see other puppet implementations' convention).
     */
    abstract messageVoice                         (messageId: string)                       : Promise<FileBoxInterface>
    /**
     * Second-request accessor for a voice message's ASR (voice-to-text) result.
     *
     * Returns a discriminated payload `{ text, noSpeech }` rather than a bare
     * string: `noSpeech = true` means the puppet ASR confirmed the voice has no
     * valid speech (e.g. WeCom EMPTY_VOICE_TEXT_2070), so the bot can skip its
     * own paid ASR; otherwise `text` carries the transcription.
     *
     * Implementations that do not support voice second-request should
     * `throw throwUnsupportedError()` (see other puppet implementations' convention).
     */
    abstract messageVoiceText                     (messageId: string)                       : Promise<VoiceTextPayload>
    abstract messageMiniProgram                   (messageId: string)                       : Promise<MiniProgramPayload>
    abstract messageUrl                           (messageId: string)                       : Promise<UrlLinkPayload>
    abstract messageLocation                      (messageId: string)                       : Promise<LocationPayload>
    abstract messageChannel                       (messageId: string)                       : Promise<ChannelPayload>
    abstract messageChannelCard                   (messageId: string)                       : Promise<ChannelCardPayload>
    abstract messageConsultCard                   (messageId: string)                       : Promise<ConsultCardPayload>
    abstract messagePremiumOnlineAppointmentCard  (messageId: string)                       : Promise<PremiumOnlineAppointmentCardPayload>
    abstract messageWxxdProduct                   (messageId: string)                       : Promise<WxxdProductPayload>
    abstract messageWxxdOrder                     (messageId: string)                       : Promise<WxxdOrderPayload>
    abstract messageEmail                         (messageId: string)                       : Promise<EmailPayload>
    abstract messageCallRecord                    (messageId: string)                       : Promise<CallRecordPayload>
    abstract messageChatHistory                   (messageId: string)                       : Promise<ChatHistoryPayload[]>

    abstract messageForward                          (conversationId: string, messageId: string | string[])           : Promise<void | string>
    abstract messageSendContact                      (conversationId: string, contactId: string)                      : Promise<void | string>
    abstract messageSendFile                         (conversationId: string, file: FileBoxInterface)                 : Promise<void | string>
    abstract messageSendLocation                     (conversationId: string, locationPayload: LocationPayload)       : Promise<void | string>
    abstract messageSendMiniProgram                  (conversationId: string, miniProgramPayload: MiniProgramPayload) : Promise<void | string>
    abstract messageSendPost                         (conversationId: string, postPayload: PostPayload)               : Promise<void | string>
    abstract messageSendText                         (conversationId: string, text: string, options?: MessageSendTextOptions) : Promise<void | string>
    abstract messageSendUrl                          (conversationId: string, urlLinkPayload: UrlLinkPayload)         : Promise<void | string>
    abstract messageSendChannel                      (conversationId: string, channelPayload: ChannelPayload)         : Promise<void | string>
    abstract messageSendChannelCard                  (conversationId: string, channelCardPayload: ChannelCardPayload) : Promise<void | string>
    abstract messageSendConsultCard                  (conversationId: string, consultCardPayload: ConsultCardPayload) : Promise<void | string>

    abstract messageBatchSendText                    (conversationIds: string[], text: string, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendFile                    (conversationIds: string[], file: FileBoxInterface, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchForward                     (conversationIds: string[], messageId: string | string[], batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendContact                 (conversationIds: string[], contactId: string, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendUrl                     (conversationIds: string[], urlLinkPayload: UrlLinkPayload, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendMiniProgram             (conversationIds: string[], miniProgramPayload: MiniProgramPayload, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendLocation                (conversationIds: string[], locationPayload: LocationPayload, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendChannel                 (conversationIds: string[], channelPayload: ChannelPayload, batchTaskId?: string) : Promise<MessageBatchSendResponse>
    abstract messageBatchSendChannelCard             (conversationIds: string[], channelCardPayload: ChannelCardPayload, batchTaskId?: string) : Promise<MessageBatchSendResponse>

    // im-specific
    abstract messageSendPremiumOnlineAppointmentCard (conversationId: string, premiumOnlineAppointmentCardSendPayload : PremiumOnlineAppointmentCardSendPayload) : Promise<void | string>
    abstract messageSendDouyinOneClickPhoneCollection(conversationId: string, douyinOneClickPhoneCollectionSendPayload: {}) : Promise<void | string>
    abstract messageSendWxxdProduct(conversationId: string, productId: string) : Promise<void | string>
    abstract messageSendWxxdOrder(conversationId: string, orderId: string) : Promise<void | string>
    abstract messageSendEmail(conversationId: string, emailPayload: EmailPayload) : Promise<void | string>

    abstract messageRecall (messageId: string) : Promise<boolean>

    /**
     * https://github.com/juzibot/wechaty-puppet-wxwork/issues/892
     */

    abstract messagePreview (messageId: string): Promise<FileBoxInterface | undefined>

    abstract getMessageBroadcastTarget(): Promise<MessageBroadcastTargets>
    abstract createMessageBroadcast(targets: string[], content: PostPayload): Promise<void | string>
    abstract getMessageBroadcastStatus(id: string): Promise<{
      status: BroadcastStatus,
      detail: {
        contactId?: string,
        roomId?: string,
        status: BroadcastTargetStatus,
      }[]
    }>

    /**
     * Issue #155 - https://github.com/wechaty/puppet/issues/155
     *
     * @protected
     */
    abstract messageRawPayload (messageId: string)     : Promise<any>

    /**
     * Issue #155 - https://github.com/wechaty/puppet/issues/155
     *
     * @protected
     */
    abstract messageRawPayloadParser (rawPayload: any) : Promise<MessagePayload>

    /**
     * Issue #155 - https://github.com/wechaty/puppet/issues/155
     *
     * @protected
     */
    messagePayloadCache (messageId: string): undefined | MessagePayload {
      // this.log.silly('PuppetMessageMixin', 'messagePayloadCache(id=%s) @ %s', messageId, this)
      if (!messageId) {
        throw new Error('no id')
      }
      const cachedPayload = this.cache.message?.get(messageId)
      if (cachedPayload) {
        // this.log.silly('PuppetMessageMixin', 'messagePayloadCache(%s) cache HIT', messageId)
      } else {
        this.log.silly('PuppetMessageMixin', 'messagePayloadCache(%s) cache MISS', messageId)
      }

      return cachedPayload
    }

    async messagePayload (
      messageId: string,
    ): Promise<MessagePayload> {
      this.log.verbose('PuppetMessageMixin', 'messagePayload(%s)', messageId)

      if (!messageId) {
        throw new Error('no id')
      }

      /**
      * 1. Try to get from cache first
      */
      const cachedPayload = this.messagePayloadCache(messageId)
      if (cachedPayload) {
        return cachedPayload
      }

      /**
      * 2. Cache not found
      */
      const rawPayload = await this.messageRawPayload(messageId)
      const payload    = await this.messageRawPayloadParser(rawPayload)

      if (!this.cache.disabled) {
        this.cache.message?.set(messageId, payload)
        this.log.silly('PuppetMessageMixin', 'messagePayload(%s) cache SET', messageId)
      }

      return payload
    }

    messageList (): string[] {
      this.log.verbose('PuppetMessageMixin', 'messageList()')
      /**
       * cache.disabled is set synchronously in the CacheAgent constructor,
       * but the LRU instances are only created in the async cache.start().
       * Between construction and start we must not blindly assume the
       * LRU exists -- fall through to [] when it does not.
       */
      if (this.cache.disabled || !this.cache.message) {
        return []
      }
      return [ ...this.cache.message.keys() ]
    }

    async messageSearch (
      query?: MessageQueryFilter,
    ): Promise<string[] /* Message Id List */> {
      this.log.verbose('PuppetMessageMixin', 'messageSearch(%s)', JSON.stringify(query))

      /**
       * Huan(202110): optimize for search id
       */
      if (query?.id) {
        try {
          // make sure the room id has valid payload
          await this.messagePayload(query.id)
          return [ query.id ]
        } catch (e) {
          this.log.verbose('PuppetMessageMixin', 'messageSearch() payload not found for id "%s"', query.id)
          return []
        }
      }

      /**
       * Deal with non-id queries
       */
      const allMessageIdList: string[] = this.messageList()
      this.log.silly('PuppetMessageMixin', 'messageSearch() allMessageIdList.length=%d', allMessageIdList.length)

      if (!query || Object.keys(query).length <= 0) {
        return allMessageIdList
      }

      const messagePayloadList: MessagePayload[] = await Promise.all(
        allMessageIdList.map(
          id => this.messagePayload(id),
        ),
      )

      const filterFunction = this.messageQueryFilterFactory(query)

      const messageIdList = messagePayloadList
        .filter(filterFunction)
        .map(payload => payload.id)

      this.log.silly('PuppetMessageMixin', 'messageSearch() messageIdList filtered. result length=%d', messageIdList.length)

      return messageIdList
    }

    /**
     * Issue #155 - Mixin: Property 'messageRawPayload' of exported class expression may not be private or protected.ts(4094)
     *  @seehttps://github.com/wechaty/puppet/issues/155
     *
     * @protected
     */
    messageQueryFilterFactory (
      query: MessageQueryFilter,
    ): MessagePayloadFilterFunction {
      this.log.verbose('PuppetMessageMixin', 'messageQueryFilterFactory(%s)',
        JSON.stringify(query),
      )

      if (Object.keys(query).length <= 0) {
        throw new Error('query empty')
      }

      const filterFunctionList: MessagePayloadFilterFunction[] = []

      const filterKeyList = Object.keys(query) as Array<keyof MessageQueryFilter>

      for (const filterKey of filterKeyList) {
        // TypeScript bug: have to set `undefined | string | RegExp` at here, or the later code type check will get error
        const filterValue: undefined | string | MessageType | RegExp = query[filterKey]
        if (!filterValue) {
          throw new Error('filterValue not found for filterKey: ' + filterKey)
        }

        let filterFunction: MessagePayloadFilterFunction

        if (filterValue instanceof RegExp) {
          filterFunction = (payload: MessagePayload) => filterValue.test(payload[filterKey] as string)
        } else { // if (typeof filterValue === 'string') {
          filterFunction = (payload: MessagePayload) => filterValue === payload[filterKey]
        }

        filterFunctionList.push(filterFunction)
      }

      const allFilterFunction: MessagePayloadFilterFunction = payload => filterFunctionList.every(func => func(payload))

      return allFilterFunction
    }

    async messageQuestionList (
      messageId: string,
    ): Promise<QuestionListPayload> {
      this.log.verbose('PuppetMessageMixin', 'messageQuestionList(%s)', messageId)
      throw new Error('messageQuestionList is unsupported by this puppet')
    }

    async messagePayloadDirty (
      id: string,
    ): Promise<void> {
      this.log.verbose('PuppetMessageMixin', 'messagePayloadDirty(%s)', id)

      await this.__dirtyPayloadAwait(
        DirtyType.Message,
        id,
      )
    }

    /**
     * send a sayable payload for event driven API and convenience
     *
     * @param conversationId
     * @param sayable
     * @returns
     */
    messageSend (
      conversationId: string,
      sayable: SayablePayload,
    ): Promise<void | string> {
      this.log.verbose('PuppetMessageMixin', 'messageSend(%s, {type:%s})', conversationId, sayable.type)

      switch (sayable.type) {
        case sayableTypes.Attachment:
        case sayableTypes.Audio:
        case sayableTypes.Emoticon:
        case sayableTypes.Image:
        case sayableTypes.Video:
          return this.messageSendFile(conversationId, filebox(sayable.payload.filebox))
        case sayableTypes.Contact:
          return this.messageSendContact(conversationId, sayable.payload.contactId)
        case sayableTypes.Location:
          return this.messageSendLocation(conversationId, sayable.payload)
        case sayableTypes.MiniProgram:
          return this.messageSendMiniProgram(conversationId, sayable.payload)
        case sayableTypes.Url:
          return this.messageSendUrl(conversationId, sayable.payload)
        case sayableTypes.Text:
          return this.messageSendText(conversationId, sayable.payload.text, sayable.payload.mentions)
        case sayableTypes.Post:
          return this.messageSendPost(conversationId, sayable.payload)
        case sayableTypes.Channel:
          return this.messageSendChannel(conversationId, sayable.payload)
        case sayableTypes.ChannelCard:
          return this.messageSendChannelCard(conversationId, sayable.payload)
        case sayableTypes.PremiumOnlineAppointmentCard:
          return this.messageSendPremiumOnlineAppointmentCard(conversationId, sayable.payload)
        case sayableTypes.WxxdProduct:
          return this.messageSendWxxdProduct(conversationId, sayable.payload.productId)
        case sayableTypes.WxxdOrder:
          return this.messageSendWxxdOrder(conversationId, sayable.payload.orderId)
        case sayableTypes.Email:
          return this.messageSendEmail(conversationId, sayable.payload)
        default:
          throw new Error('unsupported sayable payload: ' + JSON.stringify(sayable))
      }
    }

  }

  return MessageMixin
}

type MessageMixin = ReturnType<typeof messageMixin>

type ProtectedPropertyMessageMixin =
  | 'messagePayloadCache'
  | 'messageQueryFilterFactory'
  | 'messageRawPayload'
  | 'messageRawPayloadParser'

export type {
  MessageMixin,
  ProtectedPropertyMessageMixin,
}
export { messageMixin }
