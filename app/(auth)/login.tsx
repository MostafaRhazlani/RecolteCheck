import { useAuth } from '@/src/presentation/context/AuthContext';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView, Platform, ScrollView,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const { login, isSubmitting, error, clearError } = useAuth();
    const insets = useSafeAreaInsets();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        if (!email.trim() || !password.trim()) return;
        clearError();
        try {
            await login(email.trim(), password);
        } catch (_) { }
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-gray-50 dark:bg-gray-900"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: insets.top + 24 }}
                keyboardShouldPersistTaps="handled"
            >
                {/* ── Header ── */}
                <View className="items-center mb-9">
                    <View className="mb-4">
                        <Image
                            source={require('../../assets/images/reccheck-logo.png')}
                            style={{ width: 200, height: 60 }}
                        />
                    </View>
                    <Text className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-wide mt-2">RecolteCheck</Text>
                    <Text className="text-base text-gray-500 dark:text-gray-400 mt-1">Welcome back, Farmer</Text>
                </View>

                {/* ── Card ── */}
                <View className="bg-white dark:bg-gray-800 rounded-[20px] p-6 border border-gray-200 dark:border-gray-700 shadow-sm shadow-gray-200 dark:shadow-none elevation-sm">
                    {/* Error banner */}
                    {error ? (
                        <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4 border border-red-400 dark:border-red-800">
                            <Text className="text-red-700 dark:text-red-400 text-sm font-medium text-center">{error}</Text>
                        </View>
                    ) : null}

                    {/* Email */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5 mt-3.5">Email</Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base"
                        placeholder="farmer@example.com"
                        placeholderTextColor="#9CA3AF"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={email}
                        onChangeText={setEmail}
                    />

                    {/* Password */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5 mt-3.5">Password</Text>
                    <View className="flex-row items-center border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-900 overflow-hidden pr-2">
                        <TextInput
                            className="flex-1 px-4 py-3.5 text-gray-900 dark:text-white text-base"
                            placeholder="••••••••"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity
                            className="p-3"
                            onPress={() => setShowPassword(v => !v)}
                        >
                            <Feather name={showPassword ? 'eye-off' : 'eye'} size={20} color="#6B7280" />
                        </TouchableOpacity>
                    </View>

                    {/* Submit */}
                    <TouchableOpacity
                        className={`rounded-xl py-4 items-center mt-7 shadow-sm shadow-emerald-500 elevation-md ${isSubmitting ? 'bg-emerald-200' : 'bg-emerald-500'}`}
                        onPress={handleLogin}
                        disabled={isSubmitting}
                        activeOpacity={0.85}
                    >
                        {isSubmitting
                            ? <ActivityIndicator color="#fff" />
                            : <Text className="text-white font-bold text-base tracking-wide">Sign In</Text>
                        }
                    </TouchableOpacity>

                    {/* Link to register */}
                    <View className="flex-row justify-center mt-6">
                        <Text className="text-gray-500 dark:text-gray-400 text-[15px]">Don't have an account? </Text>
                        <Link href="/(auth)/register" asChild>
                            <TouchableOpacity>
                                <Text className="text-emerald-500 font-bold text-[15px]">Create one</Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
