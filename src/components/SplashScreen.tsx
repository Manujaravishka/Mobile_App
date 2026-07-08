import { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing, runOnJS,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const containerOpacity = useSharedValue(1);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.back(1.5)) });
    logoScale.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.back(1.5)) });
    textOpacity.value = withDelay(400, withTiming(1, { duration: 400 }));

    const timeout = setTimeout(() => {
      containerOpacity.value = withTiming(0, { duration: 500 }, (finished) => {
        if (finished && onFinish) runOnJS(onFinish)();
      });
    }, 2200);

    return () => clearTimeout(timeout);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: logoScale.value }], opacity: logoOpacity.value }));
  const textAnimatedStyle = useAnimatedStyle(() => ({ opacity: textOpacity.value }));
  const containerAnimatedStyle = useAnimatedStyle(() => ({ opacity: containerOpacity.value }));

  return (
    <Animated.View style={[styles.container, containerAnimatedStyle]}>
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <Text style={styles.logoEmoji}>📚</Text>
      </Animated.View>
      <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
        <Text style={styles.title}>BookNest</Text>
        <Text style={styles.subtitle}>Premium Digital Library</Text>
      </Animated.View>
    </Animated.View>
  );
}

const Text = Animated.Text;
const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFill, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.bg, zIndex: 9999 },
  logoContainer: { width: 120, height: 120, borderRadius: 32, backgroundColor: Colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: Colors.gold },
  logoEmoji: { fontSize: 56 },
  textContainer: { alignItems: 'center' },
  title: { fontSize: 42, fontWeight: '800', color: Colors.text, letterSpacing: 2 },
  subtitle: { fontSize: 16, fontWeight: '500', color: Colors.gold, letterSpacing: 4, marginTop: 8, textTransform: 'uppercase' },
});
