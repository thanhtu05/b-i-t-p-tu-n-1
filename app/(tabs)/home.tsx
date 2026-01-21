import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Linking } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons'; // Thêm icon FontAwesome cho social media

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={{ uri: 'https://res.cloudinary.com/dzjlcbwwh/image/upload/v1767681492/viettech/avatars/viettech/avatars/22a08c3a-6787-41c1-b1ac-a2e817736941.jpg' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Hoang Thanh Tu</Text>
        <Text style={styles.title}>Web & Mobile Developer</Text>
        <Text style={styles.bio}>
          Chào bạn! Tôi là một nhà phát triển phần mềm đầy nhiệt huyết, chuyên tạo ra các ứng dụng web và di động hiện đại, thân thiện với người dùng. Tôi yêu thích việc học hỏi công nghệ mới và giải quyết các vấn đề phức tạp.
        </Text>

        <View style={styles.socialLinks}>
          <FontAwesome name="github" size={30} color="#333" style={styles.socialIcon} onPress={() => Linking.openURL('https://github.com/yourusername')} />
          <FontAwesome name="linkedin-square" size={30} color="#0077B5" style={styles.socialIcon} onPress={() => Linking.openURL('https://linkedin.com/in/yourprofile')} />
          <Ionicons name="mail" size={30} color="#D44638" style={styles.socialIcon} onPress={() => Linking.openURL('mailto:youremail@example.com')} />
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Kỹ Năng Chính</Text>
        <View style={styles.skillRow}>
          <Text style={styles.skillItem}>React Native</Text>
          <Text style={styles.skillItem}>ReactJS</Text>
          <Text style={styles.skillItem}>JavaScript/TypeScript</Text>
        </View>
        <View style={styles.skillRow}>
          <Text style={styles.skillItem}>Node.js</Text>
          <Text style={styles.skillItem}>Firebase</Text>
          <Text style={styles.skillItem}>UI/UX Design</Text>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Sở Thích</Text>
        <Text style={styles.hobbyItem}>Lập trình các dự án cá nhân 💻</Text>
        <Text style={styles.hobbyItem}>Đọc sách công nghệ 📚</Text>
        <Text style={styles.hobbyItem}>Du lịch và khám phá những vùng đất mới ✈️</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f8f9fa', // Nền màu xám nhạt
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5, // Đổ bóng cho Android
    shadowColor: '#000', // Đổ bóng cho iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#3498db',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    color: '#555',
    marginBottom: 15,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  socialIcon: {
    padding: 10,
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#34495e', // Màu xanh đen
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  skillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  skillItem: {
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
    marginBottom: 10,
    fontSize: 15,
    color: '#2c3e50',
    fontWeight: '500',
  },
  hobbyItem: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
  },
});