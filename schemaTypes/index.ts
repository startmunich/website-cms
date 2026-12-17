import {memberStoryType} from './documents/member-story'
import {networkCompanyType} from './documents/network-company'
import {newsItemType} from './documents/news-item'
import {partnerType} from './documents/partner'
import {postType} from './documents/post'
import {startupType} from './documents/startup'
import {authorType} from './documents/author'
import {callToActionType} from './objects/call-to-action'
import {cardGridType} from './objects/card-grid'
import {imageGalleryType} from './objects/image-gallery'
import {linkedinPostsType} from './objects/linkedin-posts'
import {partnerGridType} from './objects/partner-grid'
import {postImageType} from './objects/post-image'
import {statsRowType} from './objects/stats-row'
import {twoColumnType} from './objects/two-column'
import {videoEmbedType} from './objects/video-embed'

export const schemaTypes = [
  postType,
  authorType,
  memberStoryType,
  startupType,
  partnerType,
  networkCompanyType,
  newsItemType,
  // Post body blocks
  postImageType,
  videoEmbedType,
  imageGalleryType,
  twoColumnType,
  statsRowType,
  cardGridType,
  partnerGridType,
  linkedinPostsType,
  callToActionType,
]
