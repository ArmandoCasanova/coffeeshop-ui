import { View, Text } from "react-native";

type PreviousOrderProps = {
  id: string | number;
  date: string;
  itemCount: number;
  total: number;
  paymentMethod: string;
};

const PreviousOrder = ({ id, date, itemCount, total, paymentMethod }: PreviousOrderProps) => {
  return (
    <View 
      className="w-full flex-row items-center p-4 md:p-5 bg-gray-300 rounded-3xl justify-evenly mb-4"
    >
      <View className="bg-gray-100 p-1 md:p-2 rounded-2xl">
        <Text 
          className="text-xs md:text-sm text-brown-300"
        >
          {date}
        </Text>
      </View>
      
      <View className="flex-1 ml-2 md:ml-4">
        <Text 
          className="text-sm md:text-base text-brown-800"
        >
          {itemCount} artículos
        </Text>
      </View>
      
      <Text 
        className="text-sm md:text-lg text-brown-800 font-poppinsBold"
      >
        ${total.toFixed(2)}
      </Text>
      
      <View className="flex-1 ml-2 md:ml-4 bg-cream-100 rounded-3xl p-1 md:p-2 items-center">
        <Text 
          className="text-xs md:text-sm text-gray-500"
        >
          {paymentMethod}
        </Text>
      </View>

    </View>
  );
};

export default PreviousOrder;