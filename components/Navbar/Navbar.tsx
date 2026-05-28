import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Icon } from "@/constants/images";
import { useRouter } from 'expo-router';

const TABS = [
  { key: "home", icon: Icon.Home, iconSelected: Icon.HomeSelected },
  { key: "wallet", icon: Icon.Wallet, iconSelected: Icon.WalletSelected },
  { key: "order", icon: Icon.Coffee, iconSelected: Icon.CoffeeSelected },
  { key: "profile", icon: Icon.Profile, iconSelected: Icon.ProfileSelected },
];

export type NavbarTab = typeof TABS[number]["key"];

interface NavbarProps {
  selected: NavbarTab;
  onTabPress: (tab: NavbarTab) => void;
}

const tabToRoute = {
  home: '/(mainpages)/home',
  wallet: '/(mainpages)/wallet',
  order: '/(mainpages)/orders',
  profile: '/(mainpages)/settings',
} as const;

const Navbar: React.FC<NavbarProps> = ({ selected, onTabPress }) => {
  const router = useRouter();
  return (
    <View
      className="flex-row justify-between items-center bg-white px-6 py-3 pb-14"
      style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, elevation: 8 }}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === selected;
        const IconComponent = isActive ? tab.iconSelected : tab.icon;
        const iconColor = isActive ? '#4A2505' : '#A8A8A8';
        return (
          <TouchableOpacity
            key={tab.key}
            testID={`navbar-tab-${tab.key}`}
            onPress={() => {
              onTabPress(tab.key);
              router.replace(tabToRoute[tab.key as keyof typeof tabToRoute]);
            }}
            activeOpacity={0.7}
            className="flex-1 items-center"
          >
            <IconComponent
              width={32}
              height={32}
              fill={iconColor}
            />
            {isActive && (
              <View className="w-6 h-1 rounded-full bg-brown-800 mt-1" />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Navbar;
