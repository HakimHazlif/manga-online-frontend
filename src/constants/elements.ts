import { ReactionType } from '@/types/comment';
import { AiFillLike } from 'react-icons/ai';
import {
  BsEmojiGrinFill,
  BsFillEmojiAngryFill,
  BsFillEmojiSurpriseFill,
  BsFillEmojiTearFill,
} from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa';
import { FaFaceLaughSquint } from 'react-icons/fa6';

export const reactions: ReactionType[] = [
  {
    name: 'like',
    arabicName: 'أعجبني',
    Icon: AiFillLike,
    iconColor: 'oklch(62.3% 0.214 259.815)',
  },
  {
    name: 'love',
    arabicName: 'أحببته',
    Icon: FaHeart,
    iconColor: '#fb2c36',
  },
  {
    name: 'haha',
    arabicName: 'أضحكني',
    Icon: FaFaceLaughSquint,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'wow',
    arabicName: 'واو',
    Icon: BsFillEmojiSurpriseFill,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'sad',
    arabicName: 'أحزنني',
    Icon: BsFillEmojiTearFill,
    iconColor: 'oklch(79.5% 0.184 86.047)',
  },
  {
    name: 'angry',
    arabicName: 'أغضبني',
    Icon: BsFillEmojiAngryFill,
    iconColor: 'oklch(66.6% 0.179 58.318)',
  },
];
