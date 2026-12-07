export interface ThemeOption {
  id: string;
  name: string;
  labels: {
    id: string;
    en: string;
  };
  surface: string;
  dots: string;
  trim: string;
  headerInk: string;
  chipBg: string;
  chipHoverBg: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'green',
    name: 'Green',
    labels: { id: 'Hijau', en: 'Green' },
    surface: '#1D8456',
    dots: 'rgba(255, 255, 255, 0.08)',
    trim: '#95E5B8',
    headerInk: '#FFFDF9',
    chipBg: 'rgba(35, 20, 51, 0.34)',
    chipHoverBg: 'rgba(35, 20, 51, 0.52)',
  },
  {
    id: 'red',
    name: 'Red',
    labels: { id: 'Merah', en: 'Red' },
    surface: '#C72C41',
    dots: 'rgba(255, 255, 255, 0.08)',
    trim: '#F6B91E',
    headerInk: '#FFFDF9',
    chipBg: 'rgba(35, 20, 51, 0.36)',
    chipHoverBg: 'rgba(35, 20, 51, 0.54)',
  },
  {
    id: 'purple',
    name: 'Purple',
    labels: { id: 'Ungu', en: 'Purple' },
    surface: '#5B1E8A',
    dots: 'rgba(255, 255, 255, 0.08)',
    trim: '#E01C8E',
    headerInk: '#FFFDF9',
    chipBg: 'rgba(35, 20, 51, 0.42)',
    chipHoverBg: 'rgba(35, 20, 51, 0.62)',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    labels: { id: 'Kuning', en: 'Yellow' },
    surface: '#F4B924',
    dots: 'rgba(35, 20, 51, 0.07)',
    trim: '#E01C8E',
    headerInk: '#231433',
    chipBg: 'rgba(255, 253, 249, 0.72)',
    chipHoverBg: 'rgba(255, 253, 249, 0.92)',
  },
  {
    id: 'blue',
    name: 'Blue',
    labels: { id: 'Biru', en: 'Blue' },
    surface: '#1174B8',
    dots: 'rgba(255, 255, 255, 0.08)',
    trim: '#7BD5F5',
    headerInk: '#FFFDF9',
    chipBg: 'rgba(35, 20, 51, 0.34)',
    chipHoverBg: 'rgba(35, 20, 51, 0.52)',
  },
  {
    id: 'grey',
    name: 'Grey',
    labels: { id: 'Abu-abu', en: 'Grey' },
    surface: '#495867',
    dots: 'rgba(255, 255, 255, 0.07)',
    trim: '#C7D3DD',
    headerInk: '#FFFDF9',
    chipBg: 'rgba(35, 20, 51, 0.38)',
    chipHoverBg: 'rgba(35, 20, 51, 0.56)',
  },
];
