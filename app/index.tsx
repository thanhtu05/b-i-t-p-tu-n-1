import React, { useEffect } from 'react';
import { View, Image, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';

export default function IntroScreen() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0); // Khởi tạo giá trị cho opacity
  const scaleAnim = new Animated.Value(0.7); // Khởi tạo giá trị cho scale

  useEffect(() => {
    // Hiệu ứng Fade In cho logo
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500, // Logo hiện ra trong 1.5 giây
      useNativeDriver: true,
    }).start();

    // Hiệu ứng Scale (logo lớn dần)
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1500, // Kéo dài 1.5 giây
      easing: Easing.elastic(1), // Hiệu ứng đàn hồi
      useNativeDriver: true,
    }).start();

    // Bộ đếm 10 giây để chuyển trang
    const timer = setTimeout(() => {
      // Bắt đầu hiệu ứng fade out và scale down trước khi chuyển trang
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500, // Mờ dần trong 0.5 giây
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.5,
          duration: 500, // Thu nhỏ trong 0.5 giây
          useNativeDriver: true,
        }),
      ]).start(() => {
        router.replace('/(tabs)/home');
      });
    }, 9500); // 9.5 giây để logo biến mất, tổng cộng là 10 giây

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
        {/* Thay thế bằng URL logo thật của bạn */}
        <Image
          source={{ uri: 'https://res.cloudinary.com/dzjlcbwwh/image/upload/v1767795099/7fcada1f-5d5a-41fb-ba7a-ca43fc7961ad.png' }}
          style={styles.logo}
        />
        <Text style={styles.brandText}>Thanh Tu</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3498db', // Màu nền xanh đẹp mắt
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  brandText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});