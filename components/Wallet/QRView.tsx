import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import QRCodeStyled from 'react-native-qrcode-styled';
import { IMAGES } from "@/constants/images";
import { useAuth } from '@/context/AuthProvider';
import { useUserPoints } from '@/hooks/useUserPoints';

const QrView = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { points } = useUserPoints();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 50); 

    return () => clearTimeout(timer); 
  }, []);

  const qrData = user ? `user-id:${user.userId}` : 'user-id:guest';

  return (
    <View className="flex items-center justify-center p-6 min-h-[450px]">
      {isLoading ? (
        <ActivityIndicator size="large" color="#9C6C44" />
      ) : (
        <>
          <Text className="text-2xl font-poppinsMedium text-brown-300 my-3 text-center">
            Escanea el código en caja para preparar tu orden
          </Text>
          <View className="p-9 justify-center items-center">
            <View className="bg-brown-100 p-4 rounded-2xl ">
              <QRCodeStyled
                data={qrData} 
                size={220}
                style={{ backgroundColor: "transparent" }}
                padding={0}
                pieceBorderRadius={3}
                isPiecesGlued={true}
                color={"#5E483C"}
                logo={{
                  href: IMAGES.Logo,
                  height: 50,
                  width: 50,
                }}
              />
            </View>
          </View>
          <Text className="text-brown-600 w-[90%] text-center text-2xl font-poppinsMedium mt-9 bg-cream-100 rounded-3xl px-4 py-1">
            {Math.round(points)} {Math.round(points) === 1 ? 'Punto' : 'Puntos'}
          </Text>
        </>
      )}
    </View>
  );
};

export default QrView;