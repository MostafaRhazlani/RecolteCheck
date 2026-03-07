import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HarvestCard from '@/components/harvests/HarvestCard';
import HarvestFormModal from '@/components/harvests/HarvestFormModal';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { HarvestEntry } from '@/src/domain/models/HarvestEntry';
import { useHarvests } from '@/src/presentation/context/HarvestContext';
import { usePlots } from '@/src/presentation/context/PlotContext';

export default function HarvestsScreen() {
    const { plotId } = useLocalSearchParams<{ plotId: string }>();
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const colorScheme = useColorScheme();
    const { plots } = usePlots();
    const { isLoading, error, getHarvestsForPlot, addEntry, updateEntry, deleteEntry } = useHarvests();

    const plot = plots.find((p) => p.id === plotId);
    const harvests = plotId ? getHarvestsForPlot(plotId) : [];
    const [modalVisible, setModalVisible] = useState(false);
    const [editingEntry, setEditingEntry] = useState<HarvestEntry | null>(null);

    const openAdd = () => { setEditingEntry(null); setModalVisible(true); };
    const openEdit = (e: HarvestEntry) => { setEditingEntry(e); setModalVisible(true); };
    const closeModal = () => setModalVisible(false);

    const handleSave = async (data: { weightKg: number; date: string; zone: string }) => {
        if (editingEntry) {
            await updateEntry(editingEntry.id, data);
        } else {
            await addEntry({ plotId: plotId!, ...data });
        }
    };

    const handleDelete = (entry: HarvestEntry) => {
        Alert.alert(
            'Delete Harvest',
            `Delete this harvest record from ${entry.date}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => deleteEntry(entry.id) },
            ]
        );
    };

    const totalKg = harvests.reduce((sum, h) => sum + h.weightKg, 0);
    const arrowColor = colorScheme === 'dark' ? '#F9FAFB' : '#111827';

    return (
        <View className="flex-1 bg-gray-50 dark:bg-gray-900">
            {/* ── Header ── */}
            <View
                style={{ paddingTop: Math.max(insets.top, 32) }}
                className="px-6 pb-4 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800 shadow-sm z-10"
            >
                <View className="flex-row justify-between items-center">
                    <View className="flex-row items-center gap-3">
                        {/* ← Back button */}
                        <TouchableOpacity
                            className="w-10 h-10 rounded-2xl bg-gray-100 dark:bg-gray-700 justify-center items-center"
                            onPress={() => router.back()}
                            activeOpacity={0.7}
                        >
                            <Feather name="arrow-left" size={20} color={arrowColor} />
                        </TouchableOpacity>
                        <View>
                            <Text className="text-gray-900 dark:text-white text-lg font-extrabold tracking-tight">
                                {plot?.name ?? 'Harvests'}
                            </Text>
                            {plot && (
                                <Text className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                                    {plot.location}
                                </Text>
                            )}
                        </View>
                    </View>
                    <TouchableOpacity
                        className="flex-row items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500"
                        onPress={openAdd}
                        activeOpacity={0.8}
                    >
                        <Feather name="plus" size={16} color="#fff" />
                        <Text className="text-white font-semibold text-sm">Record</Text>
                    </TouchableOpacity>
                </View>

                {/* ── Summary strip ── */}
                {harvests.length > 0 && (
                    <View className="flex-row gap-3 mt-4">
                        <View className="flex-1 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-3 items-center border border-emerald-200 dark:border-emerald-800">
                            <Text className="text-emerald-700 dark:text-emerald-400 font-extrabold text-lg">{harvests.length}</Text>
                            <Text className="text-emerald-600 dark:text-emerald-500 text-xs font-medium">Records</Text>
                        </View>
                        <View className="flex-1 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-3 items-center border border-emerald-200 dark:border-emerald-800">
                            <Text className="text-emerald-700 dark:text-emerald-400 font-extrabold text-lg">{totalKg.toFixed(1)} kg</Text>
                            <Text className="text-emerald-600 dark:text-emerald-500 text-xs font-medium">Total Yield</Text>
                        </View>
                        <View className="flex-1 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-3 items-center border border-emerald-200 dark:border-emerald-800">
                            <Text className="text-emerald-700 dark:text-emerald-400 font-extrabold text-lg">
                                {(totalKg / harvests.length).toFixed(1)} kg
                            </Text>
                            <Text className="text-emerald-600 dark:text-emerald-500 text-xs font-medium">Avg / Entry</Text>
                        </View>
                    </View>
                )}
            </View>

            {/* ── Body ── */}
            {isLoading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#10B981" />
                </View>
            ) : error ? (
                <View className="flex-1 justify-center items-center px-6">
                    <Feather name="alert-circle" size={40} color="#DC2626" />
                    <Text className="text-red-600 dark:text-red-400 text-center mt-3">{error}</Text>
                </View>
            ) : harvests.length === 0 ? (
                <View className="flex-1 justify-center items-center px-8">
                    <View className="w-24 h-24 rounded-full bg-emerald-50 dark:bg-emerald-900/30 justify-center items-center mb-5">
                        <Feather name="clipboard" size={40} color="#10B981" />
                    </View>
                    <Text className="text-gray-900 dark:text-white text-xl font-extrabold text-center">
                        No harvest records
                    </Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-base text-center mt-2">
                        Tap "Record" to log your first harvest for this plot.
                    </Text>
                    <TouchableOpacity
                        className="flex-row items-center gap-2 mt-7 px-6 py-3.5 rounded-2xl bg-emerald-500"
                        onPress={openAdd}
                        activeOpacity={0.85}
                    >
                        <Feather name="plus" size={18} color="#fff" />
                        <Text className="text-white font-bold text-base">Record First Harvest</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView className="flex-1 px-4 pt-5" contentContainerStyle={{ paddingBottom: 32 }}>
                    {harvests
                        .slice()
                        .sort((a, b) => b.createdAt - a.createdAt)
                        .map((entry) => (
                            <HarvestCard
                                key={entry.id}
                                entry={entry}
                                onEdit={openEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                </ScrollView>
            )}

            <HarvestFormModal
                visible={modalVisible}
                plotId={plotId!}
                initial={editingEntry}
                onClose={closeModal}
                onSave={handleSave}
            />
        </View>
    );
}
