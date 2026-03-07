import { Plot } from "@/src/domain/models/Plot";
import { useEffect, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";

interface PlotFormProps {
    visible: boolean;
    initial?: Plot | null;
    onClose: () => void;
    onSave: (data: { name: string; location: string; surfaceHa: number }) => Promise<void>;
}

export default function PlotFormModal({ visible, initial, onClose, onSave }: PlotFormProps) {
    const [name, setName] = useState(initial?.name ?? '');
    const [location, setLocation] = useState(initial?.location ?? '');
    const [surface, setSurface] = useState(initial?.surfaceHa?.toString() ?? '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Reset when modal opens with a new initial value
    useEffect(() => {
        setName(initial?.name ?? '');
        setLocation(initial?.location ?? '');
        setSurface(initial?.surfaceHa?.toString() ?? '');
        setError(null);
    }, [visible, initial]);

    const handleSave = async () => {
        if (!name.trim()) { setError('Plot name is required.'); return; }
        if (!location.trim()) { setError('Location is required.'); return; }
        const ha = parseFloat(surface);
        if (isNaN(ha) || ha <= 0) { setError('Surface must be a positive number.'); return; }

        setLoading(true);
        setError(null);
        try {
            await onSave({ name: name.trim(), location: location.trim(), surfaceHa: ha });
            onClose();
        } catch (e: any) {
            setError(e?.message ?? 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    const isEdit = !!initial;

    return (
        <Modal visible={visible} animationType="slide" transparent presentationStyle="overFullScreen">
            <KeyboardAvoidingView
                className="flex-1 justify-end"
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                {/* Backdrop */}
                <TouchableOpacity className="flex-1" activeOpacity={1} onPress={onClose} />

                {/* Sheet */}
                <View className="bg-white dark:bg-gray-800 rounded-t-3xl p-6 pb-10 border-t border-gray-200 dark:border-gray-700">
                    {/* Handle */}
                    <View className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600 self-center mb-5" />

                    <Text className="text-xl font-extrabold text-gray-900 dark:text-white mb-5">
                        {isEdit ? 'Edit Plot' : 'Add a Plot'}
                    </Text>

                    {error && (
                        <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4 border border-red-300 dark:border-red-700">
                            <Text className="text-red-600 dark:text-red-400 text-sm text-center">{error}</Text>
                        </View>
                    )}

                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">Plot Name</Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-4"
                        placeholder="e.g. North Plot"
                        placeholderTextColor="#9CA3AF"
                        value={name}
                        onChangeText={setName}
                    />

                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">Location</Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-4"
                        placeholder="e.g. Safi, Casablanca"
                        placeholderTextColor="#9CA3AF"
                        value={location}
                        onChangeText={setLocation}
                    />

                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">Surface (hectares)</Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-6"
                        placeholder="e.g. 5.5"
                        placeholderTextColor="#9CA3AF"
                        keyboardType="decimal-pad"
                        value={surface}
                        onChangeText={setSurface}
                    />

                    <TouchableOpacity
                        className={`rounded-xl py-4 items-center ${loading ? 'bg-emerald-300' : 'bg-emerald-500'}`}
                        onPress={handleSave}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        {loading
                            ? <ActivityIndicator color="#fff" />
                            : <Text className="text-white font-bold text-base">{isEdit ? 'Save Changes' : 'Add Plot'}</Text>
                        }
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}