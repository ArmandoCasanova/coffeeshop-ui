import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from '@/constants/images';

export type NotificationType = 'promotion' | 'success' | 'error' | 'points';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timeAgo: string;
  isRead?: boolean;
}

interface NotificationCardProps {
  notification: Notification;
  onPress?: (notification: Notification) => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onPress,
}) => {
  const getIconAndColor = (type: NotificationType) => {
    switch (type) {
      case 'promotion':
        return {
          backgroundColor: '#A3CAFF',
          iconColor: '#3131DE',
          icon: 'promotion',
        };
      case 'success':
        return {
          backgroundColor: '#A8FFA3',
          iconColor: '#33CD04',
          icon: 'check',
        };
      case 'error':
        return {
          backgroundColor: '#FF9187',
          iconColor: '#8B1A10',
          icon: 'cancel',
        };
      case 'points':
        return {
          backgroundColor: '#FFF8A7',
          iconColor: '#FAC000',
          icon: 'star',
        };
      default:
        return {
          backgroundColor: '#A3CAFF',
          iconColor: '#3131DE',
          icon: 'promotion',
        };
    }
  };

  const { backgroundColor, iconColor, icon } = getIconAndColor(notification.type);

  const renderIcon = () => {
    const IconComponent = (() => {
      switch (icon) {
        case 'promotion':
          return Icon.Promotion;
        case 'check':
          return Icon.Check;
        case 'cancel':
          return Icon.Cancel;
        case 'star':
          return Icon.Star;
        default:
          return Icon.Promotion;
      }
    })();

    // Tamaños específicos para cada icono
    const getIconSize = () => {
      if (icon === 'check' || icon === 'star') {
        return { width: 40, height: 40 };
      }
      return { width: 35, height: 35 };
    };

    const { width, height } = getIconSize();

    return (
      <View className="w-8 h-8 flex items-center justify-center">
        <IconComponent 
          width={width} 
          height={height} 
          fill={iconColor}
        />
      </View>
    );
  };

  return (
    <TouchableOpacity
      onPress={() => onPress?.(notification)}
      activeOpacity={0.8}
      className="w-full px-6 mb-4"
    >
      <View 
        className="bg-white rounded-[20px]" 
        style={{ 
          height: 140,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.08,
          shadowRadius: 2,
          elevation: 2,
        }}
      >
        {/* Icon Circle */}
        <View 
          className="w-[50px] h-[50px] rounded-full flex items-center justify-center absolute left-5 top-11"
          style={{ backgroundColor }}
        >
          {renderIcon()}
        </View>
        
        {/* Content */}
        <View className="flex-1 pl-24 pr-5 py-5 justify-between">
          <View>
            {/* Title */}
            <Text 
              className="text-[18px] font-bold text-[#4A2505] mb-2"
              style={{ 
                fontFamily: 'Inter',
                lineHeight: 20,
              }}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {notification.title}
            </Text>
            
            {/* Message */}
            <Text 
              className="text-[14px] font-normal text-[#4A2505] mb-2"
              style={{ 
                fontFamily: 'Inter',
                lineHeight: 18,
              }}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {notification.message}
            </Text>
          </View>
          
          {/* Time ago */}
          <Text 
            className="text-[14px] font-normal text-[#A7A4A4]"
            style={{ 
              fontFamily: 'Inter',
              lineHeight: 16,
            }}
          >
            {notification.timeAgo}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationCard;