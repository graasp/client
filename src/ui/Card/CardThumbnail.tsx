import type { JSX } from 'react';

import { Box, useTheme } from '@mui/material';

import { ItemType } from '@/openapi/client';
import Thumbnail from '@/ui/Thumbnail/Thumbnail.js';
import ItemIcon from '@/ui/icons/ItemIcon.js';
import { DEFAULT_LIGHT_PRIMARY_COLOR } from '@/ui/theme.js';

export type CardThumbnailProps = {
  thumbnail?: string;
  alt: string;
  width?: number;
  minHeight: number;
  type?: ItemType | 'capsule';
  mimetype?: string;
};
const CardThumbnail = ({
  thumbnail,
  alt,
  width,
  minHeight,
  type = 'folder',
  mimetype,
}: CardThumbnailProps): JSX.Element => {
  const theme = useTheme();

  if (thumbnail) {
    return (
      <Thumbnail url={thumbnail} alt={alt} maxHeight="100%" maxWidth={width} />
    );
  }

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgcolor={DEFAULT_LIGHT_PRIMARY_COLOR.main}
      width={width}
      height="100%"
      flexShrink={0}
      minHeight={minHeight}
      minWidth={0}
    >
      <ItemIcon
        type={type}
        mimetype={mimetype}
        alt={alt}
        color={theme.palette.primary.main}
      />
    </Box>
  );
};

export default CardThumbnail;
