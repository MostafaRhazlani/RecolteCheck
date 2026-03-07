import { useAuth } from '@/src/presentation/context/AuthContext';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView, Platform, ScrollView,
    Text, TextInput, TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RegisterScreen() {
    const { register, isSubmitting, error, clearError } = useAuth();
    const insets = useSafeAreaInsets();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const handleRegister = async () => {
        setLocalError(null);
        clearError();

        if (!firstName.trim() || !lastName.trim()) {
            setLocalError('Please enter your first and last name.');
            return;
        }
        if (!email.trim()) {
            setLocalError('Please enter your email.');
            return;
        }
        if (password.length < 6) {
            setLocalError('Password must be at least 6 characters.');
            return;
        }
        if (password !== confirm) {
            setLocalError('Passwords do not match.');
            return;
        }

        try {
            await register(firstName.trim(), lastName.trim(), email.trim(), password);
        } catch (_) { }
    };

    const displayError = localError || error;

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-gray-50 dark:bg-gray-900"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24, paddingVertical: insets.top + 48 }}
                keyboardShouldPersistTaps="handled"
            >
                {/* ── Header ── */}
                <View className="items-center mb-8">
                    <View className="mb-4">
                        <Image
                            source={require('../../assets/images/reccheck-logo.png')}
                            style={{ width: 200, height: 60 }}
                        />
                    </View>
                    <Text className="text-3xl font-extrabold text-gray-900 dark:text-white mt-2 tracking-wide">Create Account</Text>
                    <Text className="text-base text-gray-500 dark:text-gray-400 mt-1">Join RecolteCheck today</Text>
                </View>

                {/* ── Card ── */}
                <View className="bg-white dark:bg-gray-800 rounded-[20px] p-6 border border-gray-200 dark:border-gray-700 shadow-sm shadow-gray-200 dark:shadow-none elevation-sm">
                    {displayError ? (
                        <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4 border border-red-400 dark:border-red-800">
                            <Text className="text-red-700 dark:text-red-400 text-sm font-medium text-center">{displayError}</Text>
                        </View>
                    ) : null}

                    {/* Name row */}
                    <View className="flex-row gap-3">
                        <View className="flex-1">
                            <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5 mt-3">First Name</Text>
                            <TextInput
                                className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base"
                                placeholder="Youssef"
                                placeholderTextColor="#9CA3AF"
                                autoCapitalize="words"
                                value={firstName}
                                onChangeText={setFirstName}
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5 mt-3">Last Name</Text>
                            <TextInput
                                className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base"
                                placeholder="Benali"
                                placeholderTextColor="#9CA3AF"
                                autoCapitalize="words"
                                value={lastName}
                                onChangeText={setLastName}
                            />
                        </View>
                    </View>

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
                            placeholder="Min. 6 characters"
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

                    {/* Confirm password */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5 mt-3.5">Confirm Password</Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-1"
                        placeholder="Repeat password"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry={!showPassword}
                        value={confirm}
                        onChangeText={setConfirm}
                    />

                    {/* Submit */}
                    <TouchableOpacity
                        className={`rounded-xl py-4 items-center mt-7 shadow-sm shadow-emerald-500 elevation-md ${isSubmitting ? 'bg-emerald-200' : 'bg-emerald-500'}`}
                        onPress={handleRegister}
                        disabled={isSubmitting}
                        activeOpacity={0.85}
                    >
                        {isSubmitting
                            ? <ActivityIndicator color="#fff" />
                            : <Text className="text-white font-bold text-base tracking-wide">Create Account</Text>
                        }
                    </TouchableOpacity>

                    {/* Link to login */}
                    <View className="flex-row justify-center mt-6">
                        <Text className="text-gray-500 dark:text-gray-400 text-[15px]">Already have an account? </Text>
                        <Link href="/(auth)/login" asChild>
                            <TouchableOpacity>
                                <Text className="text-emerald-500 font-bold text-[15px]">Sign in</Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
