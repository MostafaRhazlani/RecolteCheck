import { useAuth } from '@/src/presentation/context/AuthContext';
import { usePlots } from '@/src/presentation/context/PlotContext';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ActivityIndicator,
    ScrollView,
    Text, TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardScreen() {
    const { user, logout, isSubmitting } = useAuth();
    const { plots } = usePlots();
    const insets = useSafeAreaInsets();
    const router = useRouter();

    if (!user) {
        return (
            <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-gray-900">
                <ActivityIndicator color="#10B981" size="large" />
            </View>
        );
    }

    const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
    const fullName = `${user.firstName} ${user.lastName}`;
    const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
    });

    return (
        <View className="flex-1 bg-gray-50 dark:bg-gray-900">
            {/* ── Fixed Header ── */}
            <View
                style={{ paddingTop: Math.max(insets.top, 32) }}
                className="flex-row justify-between items-center px-6 pb-4 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800 shadow-sm z-10"
            >
                <View className="">
                    <Image
                        source={require('../../assets/images/reccheck-logo.png')}
                        style={{ width: 100, height: 40, resizeMode: 'contain' }}
                    />
                </View>
                <TouchableOpacity
                    className="px-4 py-2 rounded-full border border-red-300 bg-red-50"
                    onPress={logout}
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? <ActivityIndicator color="#DC2626" size="small" />
                        : <Text className="text-red-600 text-sm font-semibold">Sign out</Text>
                    }
                </TouchableOpacity>
            </View>

            <ScrollView className="p-6 pb-10">
                {/* ── Profile Card ── */}
                <View className="bg-white dark:bg-gray-800 rounded-3xl p-6 items-center border border-gray-200 dark:border-gray-700 shadow-sm mb-8">
                    <View className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900 justify-center items-center mb-4 border-2 border-emerald-500">
                        <Text className="text-emerald-800 dark:text-emerald-100 text-2xl font-extrabold">{initials}</Text>
                    </View>
                    <Text className="text-gray-500 dark:text-gray-400 text-[15px]">Good morning,</Text>
                    <Text className="text-gray-900 dark:text-gray-100 text-[26px] font-extrabold mt-1 tracking-tight">{fullName}</Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-sm mt-1">{user.email}</Text>

                    <View className="bg-emerald-50 rounded-full px-4 py-1.5 mt-3.5 border border-emerald-200 flex-row items-center gap-1.5">
                        <Feather name="user" size={14} color="#047857" />
                        <Text className="text-emerald-700 font-semibold text-sm">Farmer</Text>
                    </View>
                    <Text className="text-gray-400 text-[13px] mt-3.5">Member since {memberSince}</Text>
                </View>

                {/* ── Quick Stats ── */}
                <Text className="text-gray-900 dark:text-white text-lg font-bold mb-4 tracking-tight">Overview</Text>
                <View className="flex-row gap-3 mb-8">
                    <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center border border-gray-200 dark:border-gray-700 shadow-sm">
                        <Feather name="map" size={24} color="#6B7280" className="mb-2" />
                        <Text className="text-gray-900 dark:text-white text-xl font-extrabold mt-1">{plots.length}</Text>
                        <Text className="text-gray-500 dark:text-gray-400 text-xs mt-1 font-medium">Plots</Text>
                    </View>
                    <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center border border-gray-200 dark:border-gray-700 shadow-sm">
                        <Feather name="sun" size={24} color="#6B7280" className="mb-2" />
                        <Text className="text-gray-900 dark:text-white text-xl font-extrabold mt-1">0</Text>
                        <Text className="text-gray-500 dark:text-gray-400 text-xs mt-1 font-medium">Harvests</Text>
                    </View>
                    <View className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-4 items-center border border-gray-200 dark:border-gray-700 shadow-sm">
                        <Feather name="bar-chart-2" size={24} color="#6B7280" className="mb-2" />
                        <Text className="text-gray-900 dark:text-white text-xl font-extrabold mt-1">0 kg</Text>
                        <Text className="text-gray-500 dark:text-gray-400 text-xs mt-1 font-medium">Total Yield</Text>
                    </View>
                </View>

                {/* ── Quick Actions ── */}
                <Text className="text-gray-900 dark:text-white text-lg font-bold mb-4 tracking-tight">Quick Actions</Text>

                <TouchableOpacity
                    className="flex-row items-center bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm"
                    activeOpacity={0.7}
                    onPress={() => router.push('/(tabs)/plots')}
                >
                    <View className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/50 justify-center items-center mr-4">
                        <Feather name="plus" size={24} color="#10B981" />
                    </View>
                    <View className="flex-1">
                        <Text className="text-gray-900 dark:text-white font-bold text-base">Add a Plot</Text>
                        <Text className="text-gray-500 dark:text-gray-400 text-[13px] mt-1">Register your farming plots</Text>
                    </View>
                    <Feather name="chevron-right" size={22} color="#9CA3AF" />
                </TouchableOpacity>

                <TouchableOpacity className="flex-row items-center bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm" activeOpacity={0.7}>
                    <View className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/50 justify-center items-center mr-4">
                        <Feather name="clipboard" size={22} color="#10B981" />
                    </View>
                    <View className="flex-1">
                        <Text className="text-gray-900 dark:text-white font-bold text-base">Record Harvest</Text>
                        <Text className="text-gray-500 dark:text-gray-400 text-[13px] mt-1">Log weight, date and zone</Text>
                    </View>
                    <Feather name="chevron-right" size={22} color="#9CA3AF" />
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}
