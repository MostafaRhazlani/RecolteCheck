import { HarvestEntry } from "@/src/domain/models/HarvestEntry";
import { Feather } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function HarvestCard({
    entry,
    onEdit,
    onDelete,
}: {
    entry: HarvestEntry;
    onEdit: (e: HarvestEntry) => void;
    onDelete: (e: HarvestEntry) => void;
}) {
    return (
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-5 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm">
            <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1 mr-3">
                    <View className="flex-row items-center gap-1.5">
                        <Feather name="calendar" size={14} color="#6B7280" />
                        <Text className="text-gray-900 dark:text-white font-extrabold text-base ml-1">
                            {entry.date}
                        </Text>
                    </View>
                    <View className="flex-row items-center mt-1.5 gap-1">
                        <Feather name="map-pin" size={13} color="#6B7280" />
                        <Text className="text-gray-500 dark:text-gray-400 text-sm ml-1">{entry.zone}</Text>
                    </View>
                </View>
                <View className="flex-row gap-2">
                    <TouchableOpacity
                        className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/40 justify-center items-center"
                        onPress={() => onEdit(entry)}
                    >
                        <Feather name="edit-2" size={16} color="#10B981" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/30 justify-center items-center"
                        onPress={() => onDelete(entry)}
                    >
                        <Feather name="trash-2" size={16} color="#DC2626" />
                    </TouchableOpacity>
                </View>
            </View>

            <View className="flex-row items-center pt-3 border-t border-gray-100 dark:border-gray-700">
                <View className="bg-emerald-50 dark:bg-emerald-900/30 rounded-xl px-4 py-2 border border-emerald-200 dark:border-emerald-800">
                    <Text className="text-emerald-700 dark:text-emerald-400 font-extrabold text-lg">
                        {entry.weightKg} kg
                    </Text>
                </View>
            </View>
        </View>
    );
}