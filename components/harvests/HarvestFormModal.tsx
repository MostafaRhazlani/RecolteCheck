import { HarvestEntry } from "@/src/domain/models/HarvestEntry";
import { Feather } from "@expo/vector-icons";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface FormProps {
    visible: boolean;
    plotId: string;
    initial?: HarvestEntry | null;
    onClose: () => void;
    onSave: (data: { weightKg: number; date: string; zone: string }) => Promise<void>;
}

/** Format a Date object → "YYYY-MM-DD" */
function formatDate(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

/** Parse "YYYY-MM-DD" → Date (fallback to today) */
function parseDate(s: string): Date {
    const d = new Date(s);
    return isNaN(d.getTime()) ? new Date() : d;
}

export default function HarvestFormModal({ visible, plotId, initial, onClose, onSave }: FormProps) {
    const [weight, setWeight] = useState(initial?.weightKg?.toString() ?? '');
    const [selectedDate, setSelectedDate] = useState<Date>(
        initial?.date ? parseDate(initial.date) : new Date()
    );
    const [zone, setZone] = useState(initial?.zone ?? '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Android needs an explicit "show picker" toggle
    const [showPicker, setShowPicker] = useState(false);

    useEffect(() => {
        setWeight(initial?.weightKg?.toString() ?? '');
        setSelectedDate(initial?.date ? parseDate(initial.date) : new Date());
        setZone(initial?.zone ?? '');
        setError(null);
        setShowPicker(false);
    }, [visible, initial]);

    const handleDateChange = (_: any, date?: Date) => {
        // On Android the picker closes on selection
        if (Platform.OS === 'android') setShowPicker(false);
        if (date) setSelectedDate(date);
    };

    const handleSave = async () => {
        const kg = parseFloat(weight);
        if (isNaN(kg) || kg <= 0) { setError('Weight must be a positive number.'); return; }
        if (!zone.trim()) { setError('Zone is required.'); return; }

        setLoading(true);
        setError(null);
        try {
            await onSave({ weightKg: kg, date: formatDate(selectedDate), zone: zone.trim() });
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
                <TouchableOpacity className="flex-1" activeOpacity={1} onPress={onClose} />

                <View className="bg-white dark:bg-gray-800 rounded-t-3xl p-6 pb-10 border-t border-gray-200 dark:border-gray-700">
                    {/* Handle */}
                    <View className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600 self-center mb-5" />

                    <Text className="text-xl font-extrabold text-gray-900 dark:text-white mb-5">
                        {isEdit ? 'Edit Harvest' : 'Record Harvest'}
                    </Text>

                    {error && (
                        <View className="bg-red-50 dark:bg-red-900/30 rounded-xl p-3 mb-4 border border-red-300 dark:border-red-700">
                            <Text className="text-red-600 dark:text-red-400 text-sm text-center">{error}</Text>
                        </View>
                    )}

                    {/* Weight */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">
                        Weight (kg)
                    </Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-4"
                        placeholder="e.g. 250"
                        placeholderTextColor="#9CA3AF"
                        keyboardType="decimal-pad"
                        value={weight}
                        onChangeText={setWeight}
                    />

                    {/* Date picker */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">
                        Harvest Date
                    </Text>

                    {/* iOS: inline picker always visible */}
                    {Platform.OS === 'ios' ? (
                        <View className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl overflow-hidden mb-4">
                            <DateTimePicker
                                value={selectedDate}
                                mode="date"
                                display="spinner"
                                maximumDate={new Date()}
                                onChange={handleDateChange}
                                textColor="#111827"
                            />
                        </View>
                    ) : (
                        /* Android: show a styled button that opens the system picker */
                        <>
                            <TouchableOpacity
                                className="flex-row items-center bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 mb-4 gap-3"
                                onPress={() => setShowPicker(true)}
                                activeOpacity={0.7}
                            >
                                <Feather name="calendar" size={18} color="#10B981" />
                                <Text className="text-gray-900 dark:text-white text-base flex-1">
                                    {formatDate(selectedDate)}
                                </Text>
                                <Feather name="chevron-down" size={16} color="#9CA3AF" />
                            </TouchableOpacity>

                            {showPicker && (
                                <DateTimePicker
                                    value={selectedDate}
                                    mode="date"
                                    display="default"
                                    maximumDate={new Date()}
                                    onChange={handleDateChange}
                                />
                            )}
                        </>
                    )}

                    {/* Zone */}
                    <Text className="text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1.5">
                        Zone / Section
                    </Text>
                    <TextInput
                        className="bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3.5 text-gray-900 dark:text-white text-base mb-6"
                        placeholder="e.g. North-East corner"
                        placeholderTextColor="#9CA3AF"
                        value={zone}
                        onChangeText={setZone}
                    />

                    <TouchableOpacity
                        className={`rounded-xl py-4 items-center ${loading ? 'bg-emerald-300' : 'bg-emerald-500'}`}
                        onPress={handleSave}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        {loading
                            ? <ActivityIndicator color="#fff" />
                            : <Text className="text-white font-bold text-base">{isEdit ? 'Save Changes' : 'Record Harvest'}</Text>
                        }
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}