import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trang Khám Phá</Text>
      <Text style={styles.description}>
        Đây là nơi bạn có thể thêm các phần khám phá khác của ứng dụng, như danh mục dự án, bài viết, hoặc thông tin liên hệ chi tiết hơn.
      </Text>
      <Image
        source={{ uri: 'https://picsum.photos/400/200' }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#eaf4f7', // Nền màu xanh nhạt
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2980b9',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
    lineHeight: 24,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
    marginTop: 20,
  }
});