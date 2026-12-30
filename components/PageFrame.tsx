import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabBarHeight = 50;
const pageTabGap = 14;

type PageFrameProps = {
  children: ReactNode;
  backgroundColor: string;
  style?: StyleProp<ViewStyle>;
};

export default function PageFrame({ children, backgroundColor, style }: PageFrameProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.frame,
        {
          backgroundColor,
          paddingTop: insets.top,
          paddingBottom: insets.bottom + tabBarHeight + pageTabGap,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
  },
});
