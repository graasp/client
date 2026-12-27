import { MimeTypes, PackedFileItemFactory, buildFileExtra } from '@graasp/sdk';

import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import ItemCard from './ItemCard';

const file = (name: string, mimetype: string) =>
  PackedFileItemFactory({
    name,
    extra: buildFileExtra({
      name,
      path: name,
      size: 100,
      mimetype,
      content: '',
    }),
  });

const meta = {
  title: 'Builder/ItemCard',
  component: ItemCard,
  args: {
    item: file('video.mp4', MimeTypes.Video.MP4),
    footer: <></>,
  },
} satisfies Meta<typeof ItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Video: Story = {
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('.lucide-clapperboard'),
    ).toBeVisible();
  },
};

export const File: Story = {
  args: { item: file('data.bin', 'application/octet-stream') },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.lucide-file')).toBeVisible();
  },
};

const thumbnailUrl =
  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="teal"/></svg>';

export const WithThumbnail: Story = {
  args: { thumbnailUrl },
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole('img', { name: 'video.mp4' });
    await expect(image).toHaveAttribute('src', thumbnailUrl);
    await expect(image).toBeVisible();
    await expect(
      canvasElement.querySelector('.lucide-clapperboard'),
    ).toBeNull();
  },
};

export const ExpandedVideo: Story = { ...Video, args: { dense: false } };
export const ExpandedFile: Story = {
  ...File,
  args: { ...File.args, dense: false },
};
export const ExpandedWithThumbnail: Story = {
  ...WithThumbnail,
  args: { ...WithThumbnail.args, dense: false },
};
