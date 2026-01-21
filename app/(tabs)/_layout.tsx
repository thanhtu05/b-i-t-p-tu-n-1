import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Thư viện icon có sẵn trong Expo

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: true,
      tabBarActiveTintColor: '#3498db', // Màu xanh chủ đạo
      tabBarInactiveTintColor: '#95a5a6',
      tabBarStyle: {
        backgroundColor: '#ecf0f1', // Màu nền nhẹ nhàng cho tab bar
        borderTopWidth: 1,
        borderTopColor: '#bdc3c7',
      }
    }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          headerTitle: 'Thông Tin Của Tôi', // Tiêu đề hiển thị trên thanh header
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Khám phá',
          tabBarIcon: ({ color, size }) => <Ionicons name="compass" size={size} color={color} />,
          headerTitle: 'Khám Phá Thêm',
        }}
      />
    </Tabs>
  );
}