import { Keyboard, Platform } from 'react-native';

export const dismissKeyboard = () => {
  Keyboard.dismiss();
};

export const getKeyboardSettings = () => ({
  enableOnAndroid: true,
  enableAutomaticScroll: Platform.OS === 'android',
  extraScrollHeight: Platform.OS === 'ios' ? 100 : 120,
  extraHeight: Platform.OS === 'ios' ? 120 : 140,
  keyboardOpeningTime: Platform.OS === 'ios' ? 250 : 0,
  resetScrollToCoords: { x: 0, y: 0 },
  scrollEnabled: true,
  keyboardShouldPersistTaps: 'handled' as const,
  showsVerticalScrollIndicator: false,
});

export const scrollToInput = (scrollViewRef: any, inputRef: any) => {
  if (scrollViewRef && inputRef) {
    setTimeout(() => {
      inputRef.measure((x: number, y: number, width: number, height: number, pageX: number, pageY: number) => {
        const scrollY = pageY - 150; 
        scrollViewRef.scrollTo({ x: 0, y: scrollY > 0 ? scrollY : 0, animated: true });
      });
    }, 100);
  }
};