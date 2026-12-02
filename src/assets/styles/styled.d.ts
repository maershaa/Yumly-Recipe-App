import 'styled-components';
import type { Theme as AppTheme } from '@/types';

declare module 'styled-components' {
  // Расширяем DefaultTheme типом темы приложения.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
