'use client';
import {
  ArchiveBoxXMarkIcon,
  ArrowPathIcon,
  AtSymbolIcon,
  CameraIcon,
  ChatBubbleBottomCenterTextIcon,
  CheckIcon,
  ChevronDownIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  EyeSlashIcon,
  FilmIcon,
  InformationCircleIcon,
  PaintBrushIcon,
  PencilIcon,
  SpeakerWaveIcon,
  Square2StackIcon,
  TagIcon,
  TrashIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/16/solid';
import {VideoCameraIcon} from '@heroicons/react/24/outline';
import {cn} from '@lambda-studio/css';
import {useMemo, type JSX, type SVGAttributes} from 'react';

const ICONS = {
  'archive-box-x-mark': ArchiveBoxXMarkIcon,
  'chevron-down': ChevronDownIcon,
  pencil: PencilIcon,
  'square-2-stack': Square2StackIcon,
  trash: TrashIcon,
  'at-symbol': AtSymbolIcon,
  'paint-brush': PaintBrushIcon,
  'document-text': DocumentTextIcon,
  'chat-bubble-bottom-center-text': ChatBubbleBottomCenterTextIcon,
  tag: TagIcon,
  film: FilmIcon,
  'speaker-wave': SpeakerWaveIcon,
  'code-bracket': CodeBracketIcon,
  camera: CameraIcon,
  'arrow-path': ArrowPathIcon,
  'video-camera[outlined]': VideoCameraIcon,
  check: CheckIcon,
  'x-circle': XCircleIcon,
  'x-mark': XMarkIcon,
  'exclamation-triangle': ExclamationTriangleIcon,
  'information-circle': InformationCircleIcon,
  eye: EyeIcon,
  'eye-slash': EyeSlashIcon,
};

export namespace Icon {
  export type Name = keyof typeof ICONS;
  export interface Props extends SVGAttributes<SVGSVGElement> {
    /** The name of the icon to display. */
    name: Icon.Name;
  }
}

/**
 * A component that displays an icon.
 *
 * ```tsx
 * <Icon name="archive-box-x-mark" />
 * ```
 */
export function Icon({name, className, ...props}: Icon.Props): JSX.Element {
  const IconComponent = useMemo(() => ICONS[name], [name]);
  return <IconComponent data-slot="icon" className={cn('size-4', className)} {...props} />;
}
