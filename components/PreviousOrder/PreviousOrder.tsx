import { View, Text, TouchableOpacity } from "react-native";

type PreviousOrderProps = {
  id: string | number;
  date: string;
  itemCount: number;
  total: number;
  paymentMethod: string;
  status?: string;
  isPending?: boolean;
  onPress?: () => void;
};

const PreviousOrder = ({
  id,
  date,
  itemCount,
  total,
  paymentMethod,
  status = "completed",
  isPending = false,
  onPress,
}: PreviousOrderProps) => {
  const getStatusLabel = () => {
    switch (status) {
      case "pending":
        return "Pendiente";
      case "paid":
        return "Pagado";
      case "completed":
        return "Entregado";
      case "cancelled":
        return "Cancelado";
      default:
        return status;
    }
  };

  const getStatusColorStyle = () => {
    switch (status) {
      case "pending":
        return { backgroundColor: '#A5B2A0' }; 
      case "paid":
        return { backgroundColor: '#DBEAFE' }; 
      case "completed":
        return { backgroundColor: '#BBF7D0' };
      case "cancelled":
        return { backgroundColor: '#FECACA' }; 
      default:
        return { backgroundColor: '#F3F4F6' }; 
    }
  };

  const Container = isPending && onPress ? TouchableOpacity : View;
  const isClickable = isPending && onPress;

  return (
    <Container
      className={`w-full p-4 md:p-5 rounded-3xl mb-4 ${
        isPending ? "bg-cream-200" : "bg-gray-300"
      }`}
      onPress={isClickable ? onPress : undefined}
      activeOpacity={isClickable ? 0.7 : 1}
    >
      <View className="flex-row items-center justify-between flex-wrap gap-2">
        <View className="bg-white/80 p-1 md:p-2 rounded-2xl">
          <Text className="text-xs md:text-sm text-brown-800 font-poppinsMedium">
            {date}
          </Text>
        </View>

        <View className="flex-shrink ml-2">
          <Text 
            className="text-brown-800 font-poppinsMedium"
            style={{ fontSize: 13, flexWrap: 'wrap' }}
            numberOfLines={1}
          >
            {itemCount} {itemCount === 1 ? 'artículo' : 'artículos'}
          </Text>
        </View>

        <Text 
          className="text-brown-800 font-poppinsBold"
          style={{ fontSize: 15, flexWrap: 'wrap' }}
        >
          ${total.toFixed(2)}
        </Text>

        <View className="flex-shrink ml-2 rounded-3xl p-1 md:p-2 items-center min-w-[70px]" style={isPending ? undefined : { backgroundColor: '#F5E9D5' }}>
          <Text 
            className={`${isPending ? 'font-poppinsBold text-brown-800' : 'text-gray-500'}`}
            style={{ fontSize: 11, flexWrap: 'wrap' }}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {paymentMethod}
          </Text>
        </View>
      </View>

      {isPending && (
        <View className="mt-3 flex-row items-center justify-between">
          <View style={[{ borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4 }, getStatusColorStyle()]}> 
            <Text className="text-xs md:text-sm text-brown-800 font-poppinsMedium">
              {getStatusLabel()}
            </Text>
          </View>

          <View style={{ backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 8 }}>
            <Text className="text-xs md:text-sm text-brown-800 font-poppinsBold">
              Completar pago
            </Text>
          </View>
        </View>
      )}
    </Container>
  );
};

export default PreviousOrder;
