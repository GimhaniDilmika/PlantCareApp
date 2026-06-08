import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS } from '../utils/theme';

export default function HydrationBar({ percent, color = COLORS.primary, height = 6 }) {
  const anim = useRef(new Animated.Value(0)).current;
  const safePercent = Math.max(0, Math.min(100, percent));

  useEffect(() => {
    Animated.spring(anim, {
      toValue: safePercent / 100,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start();
  }, [safePercent, anim]);

  const barColor = safePercent < 25 ? COLORS.accentRed : safePercent < 50 ? COLORS.accentOrange : color;

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}> 
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            borderRadius: height / 2,
            backgroundColor: barColor,
            width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
