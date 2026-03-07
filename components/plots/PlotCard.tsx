import { Plot } from "@/src/domain/models/Plot";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

interface PlotCardProps {
    plot: Plot;
    onEdit: (plot: Plot) => void;
    onDelete: (plot: Plot) => void;
}

export default function PlotCard({ plot, onEdit, onDelete }: PlotCardProps) {
    const router = useRouter();
    const date = new Date(plot.createdAt).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
    });

    return (
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-5 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm">
            {/* Header row */}
            <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1 mr-3">
                    <Text className="text-gray-900 dark:text-white font-extrabold text-lg leading-tight">{plot.name}</Text>
                    <View className="flex-row items-center mt-1 gap-1">
                        <Feather name="map-pin" size={13} color="#6B7280" />
                        <Text className="text-gray-500 dark:text-gray-400 text-sm ml-1">{plot.location}</Text>
                    </View>
                </View>
                {/* Actions */}
                <View className="flex-row gap-2">
                    <TouchableOpacity
                        className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/40 justify-center items-center"
                        onPress={() => onEdit(plot)}
                    >
                        <Feather name="edit-2" size={16} color="#10B981" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/30 justify-center items-center"
                        onPress={() => onDelete(plot)}
                    >
                        <Feather name="trash-2" size={16} color="#DC2626" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Stats row */}
            <View className="flex-row gap-3 pb-3 border-b border-gray-100 dark:border-gray-700">
                <View className="flex-1 items-center">
                    <Text className="text-emerald-600 dark:text-emerald-400 font-bold text-base">{plot.surfaceHa} ha</Text>
                    <Text className="text-gray-400 text-xs mt-0.5">Surface</Text>
                </View>
                <View className="w-px bg-gray-100 dark:bg-gray-700" />
                <View className="flex-1 items-center">
                    <Text className="text-gray-700 dark:text-gray-300 font-semibold text-sm">{date}</Text>
                    <Text className="text-gray-400 text-xs mt-0.5">Added</Text>
                </View>
            </View>

            {/* View Harvests CTA */}
            <TouchableOpacity
                className="flex-row items-center justify-center gap-2 mt-3 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800"
                onPress={() => router.push(`/(tabs)/plots/${plot.id}` as any)}
                activeOpacity={0.75}
            >
                <Feather name="clipboard" size={15} color="#10B981" />
                <Text className="text-emerald-700 dark:text-emerald-400 font-semibold text-sm">View Harvests</Text>
                <Feather name="chevron-right" size={15} color="#10B981" />
            </TouchableOpacity>
        </View>
    );
}