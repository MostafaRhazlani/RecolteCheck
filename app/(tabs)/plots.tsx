import { Feather } from '@expo/vector-icons';
import React, { useState, useEffect } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Plot } from '@/src/domain/models/Plot';
import { usePlots } from '@/src/presentation/context/PlotContext';
import PlotCard from '@/components/plots/PlotCard';
import PlotFormModal from '@/components/plots/PlotFormModal';

// ─── Plots Screen ──────────────────────────────────────────────────────────────

export default function PlotsScreen() {
    const insets = useSafeAreaInsets();
    const { plots, isLoading, error, addPlot, updatePlot, deletePlot } = usePlots();

    const [modalVisible, setModalVisible] = useState(false);
    const [editingPlot, setEditingPlot] = useState<Plot | null>(null);

    const openAdd = () => { setEditingPlot(null); setModalVisible(true); };
    const openEdit = (plot: Plot) => { setEditingPlot(plot); setModalVisible(true); };
    const closeModal = () => setModalVisible(false);

    const handleSave = async (data: { name: string; location: string; surfaceHa: number }) => {
        if (editingPlot) {
            await updatePlot(editingPlot.id, data);
        } else {
            await addPlot(data);
        }
    };

    const handleDelete = (plot: Plot) => {
        Alert.alert(
            'Delete Plot',
            `Are you sure you want to delete "${plot.name}"? This cannot be undone.`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete', style: 'destructive',
                    onPress: () => deletePlot(plot.id),
                },
            ]
        );
    };

    return (
        <View className="flex-1 bg-gray-50 dark:bg-gray-900">
            {/* ── Fixed Header ── */}
            <View
                style={{ paddingTop: Math.max(insets.top, 32) }}
                className="flex-row justify-between items-center px-6 pb-4 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800 shadow-sm z-10"
            >
                <Text className="text-gray-900 dark:text-white text-xl font-extrabold tracking-tight">
                    My Plots
                </Text>
                <TouchableOpacity
                    className="flex-row items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500"
                    onPress={openAdd}
                    activeOpacity={0.8}
                >
                    <Feather name="plus" size={16} color="#fff" />
                    <Text className="text-white font-semibold text-sm">Add Plot</Text>
                </TouchableOpacity>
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
            ) : plots.length === 0 ? (
                /* ── Empty State ── */
                <View className="flex-1 justify-center items-center px-8">
                    <View className="w-24 h-24 rounded-full bg-emerald-50 dark:bg-emerald-900/30 justify-center items-center mb-5">
                        <Feather name="map" size={40} color="#10B981" />
                    </View>
                    <Text className="text-gray-900 dark:text-white text-xl font-extrabold text-center">No plots yet</Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-base text-center mt-2">
                        Tap "Add Plot" to register your first farming plot.
                    </Text>
                    <TouchableOpacity
                        className="flex-row items-center gap-2 mt-7 px-6 py-3.5 rounded-2xl bg-emerald-500"
                        onPress={openAdd}
                        activeOpacity={0.85}
                    >
                        <Feather name="plus" size={18} color="#fff" />
                        <Text className="text-white font-bold text-base">Add Your First Plot</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView className="flex-1 px-4 pt-5" contentContainerStyle={{ paddingBottom: 32 }}>
                    {/* Summary badge */}
                    <View className="flex-row items-center mb-4 gap-2">
                        <View className="bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                            <Text className="text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                                {plots.length} {plots.length === 1 ? 'Plot' : 'Plots'} · {plots.reduce((s, p) => s + p.surfaceHa, 0).toFixed(2)} ha total
                            </Text>
                        </View>
                    </View>

                    {plots.map((plot) => (
                        <PlotCard
                            key={plot.id}
                            plot={plot}
                            onEdit={openEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </ScrollView>
            )}

            {/* ── Form Modal ── */}
            <PlotFormModal
                visible={modalVisible}
                initial={editingPlot}
                onClose={closeModal}
                onSave={handleSave}
            />
        </View>
    );
}
