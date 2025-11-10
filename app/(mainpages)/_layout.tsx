import React, { useState } from 'react';
import { View } from 'react-native';
import { Slot, usePathname } from 'expo-router';
import Navbar, { NavbarTab } from '@/components/Navbar';

const HIDE_NAVBAR_SUBPATHS = ['/profile/settings', '/profile/edit-profile', '/order/customize', '/order/complete-order', '/order/payment'];

export default function MainPagesLayout() {
  const pathname = usePathname();

  const [selectedTab, setSelectedTab] = useState<NavbarTab>('home');
  const hideNavbar = HIDE_NAVBAR_SUBPATHS.some((sub) => pathname.includes(sub));

  return (
    <View className="flex-1 bg-white">
      <Slot />
      {!hideNavbar && (
        <View className="absolute bottom-0 left-0 right-0">
          <Navbar selected={selectedTab} onTabPress={setSelectedTab} />
        </View>
      )}
    </View>
  );
}