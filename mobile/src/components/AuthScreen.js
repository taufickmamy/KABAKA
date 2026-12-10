import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n';
import { colors, shadow } from '../theme';

const translations = {
  fr: {
    loginEyebrow: 'VOTRE MAISON, VOTRE RYTHME',
    loginTitle: 'Ravi de vous revoir',
    loginSubtitle: 'Connectez-vous pour retrouver votre organisation familiale.',
    registerEyebrow: 'BIENVENUE CHEZ KABAKA',
    registerTitle: 'Créez votre compte',
    registerSubtitle: 'Organisez les repas et le quotidien de votre famille.',
    firstName: 'Prénom',
    lastName: 'Nom',
    email: 'Adresse e-mail',
    phone: 'Téléphone (facultatif)',
    password: 'Mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    loginAction: 'Se connecter',
    registerAction: 'Créer mon compte',
    noAccount: 'Vous n’avez pas de compte ?',
    hasAccount: 'Vous avez déjà un compte ?',
    showPassword: 'Afficher',
    hidePassword: 'Masquer',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    passwordShort: 'Le mot de passe doit contenir au moins 8 caractères.',
    genericError: 'Une erreur est survenue. Réessayez.',
  },
  mg: {
    loginEyebrow: 'NY TOKANTRANONAO, NY FANDAMINANAO',
    loginTitle: 'Faly mahita anao indray',
    loginSubtitle: 'Midira mba hiverenana amin’ny fandaminana ny fianakaviana.',
    registerEyebrow: 'TONGASOA ETO KABAKA',
    registerTitle: 'Mamorona kaonty',
    registerSubtitle: 'Alamino miaraka amin’ny fianakavianao ny sakafo sy ny asa andavanandro.',
    firstName: 'Anarana',
    lastName: 'Fanampin’anarana',
    email: 'Adiresy mailaka',
    phone: 'Finday (tsy voatery)',
    password: 'Tenimiafina',
    confirmPassword: 'Avereno ny tenimiafina',
    loginAction: 'Hiditra',
    registerAction: 'Mamorona kaonty',
    noAccount: 'Tsy mbola manana kaonty?',
    hasAccount: 'Efa manana kaonty?',
    showPassword: 'Asehoy',
    hidePassword: 'Afeno',
    passwordMismatch: 'Tsy mitovy ireo tenimiafina.',
    passwordShort: 'Tsy maintsy misy tarehintsoratra 8 farafahakeliny ny tenimiafina.',
    genericError: 'Nisy olana. Andramo indray.',
  },
};

function FormField({ label, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#A1A8A1"
        style={styles.input}
        {...inputProps}
      />
    </View>
  );
}

export default function AuthScreen({ mode }) {
  const isRegister = mode === 'register';
  const { language } = useLanguage();
  const { signIn, signUp } = useAuth();
  const text = translations[language] || translations.fr;
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError('');
  }

  async function submit() {
    setError('');

    if (isRegister && form.password.length < 8) {
      setError(text.passwordShort);
      return;
    }

    if (isRegister && form.password !== form.confirmPassword) {
      setError(text.passwordMismatch);
      return;
    }

    setIsSubmitting(true);
    try {
      if (isRegister) {
        await signUp({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          password: form.password,
        });
      } else {
        await signIn({ email: form.email.trim(), password: form.password });
      }
    } catch (submitError) {
      setError(submitError.message || text.genericError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>K</Text></View>
            <Text style={styles.brandName}>KABAKA</Text>
          </View>

          <View style={styles.heading}>
            <Text style={styles.eyebrow}>{isRegister ? text.registerEyebrow : text.loginEyebrow}</Text>
            <Text style={styles.title}>{isRegister ? text.registerTitle : text.loginTitle}</Text>
            <Text style={styles.subtitle}>{isRegister ? text.registerSubtitle : text.loginSubtitle}</Text>
          </View>

          <View style={styles.card}>
            {isRegister ? (
              <>
                <FormField
                  label={text.firstName}
                  value={form.firstName}
                  onChangeText={(value) => updateField('firstName', value)}
                  autoCapitalize="words"
                  autoComplete="given-name"
                  maxLength={100}
                  returnKeyType="next"
                />
                <FormField
                  label={text.lastName}
                  value={form.lastName}
                  onChangeText={(value) => updateField('lastName', value)}
                  autoCapitalize="words"
                  autoComplete="family-name"
                  maxLength={100}
                  returnKeyType="next"
                />
              </>
            ) : null}

            <FormField
              label={text.email}
              value={form.email}
              onChangeText={(value) => updateField('email', value)}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              maxLength={150}
              returnKeyType="next"
            />

            {isRegister ? (
              <FormField
                label={text.phone}
                value={form.phone}
                onChangeText={(value) => updateField('phone', value)}
                autoComplete="tel"
                keyboardType="phone-pad"
                maxLength={20}
                returnKeyType="next"
              />
            ) : null}

            <View style={styles.field}>
              <Text style={styles.label}>{text.password}</Text>
              <View style={styles.passwordInputWrap}>
                <TextInput
                  accessibilityLabel={text.password}
                  autoCapitalize="none"
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  onChangeText={(value) => updateField('password', value)}
                  onSubmitEditing={isRegister ? undefined : submit}
                  placeholder="••••••••"
                  placeholderTextColor="#A1A8A1"
                  returnKeyType={isRegister ? 'next' : 'done'}
                  secureTextEntry={!showPassword}
                  style={styles.passwordInput}
                  value={form.password}
                />
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setShowPassword((visible) => !visible)}
                  style={styles.passwordToggle}
                >
                  <Text style={styles.passwordToggleText}>
                    {showPassword ? text.hidePassword : text.showPassword}
                  </Text>
                </Pressable>
              </View>
            </View>

            {isRegister ? (
              <FormField
                label={text.confirmPassword}
                value={form.confirmPassword}
                onChangeText={(value) => updateField('confirmPassword', value)}
                autoCapitalize="none"
                autoComplete="new-password"
                placeholder="••••••••"
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={submit}
              />
            ) : null}

            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={submit}
              style={({ pressed }) => [styles.submitButton, pressed && styles.submitPressed, isSubmitting && styles.submitDisabled]}
            >
              {isSubmitting ? <ActivityIndicator color="#FFFFFF" /> : (
                <Text style={styles.submitText}>{isRegister ? text.registerAction : text.loginAction}</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>{isRegister ? text.hasAccount : text.noAccount}</Text>
            <Link href={isRegister ? '/login' : '/register'} asChild>
              <Pressable accessibilityRole="link" hitSlop={8}>
                <Text style={styles.switchLink}>{isRegister ? text.loginAction : text.registerAction}</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  keyboardView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 36 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 34 },
  brandMark: { width: 42, height: 42, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.green },
  brandMarkText: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  brandName: { color: colors.green, fontSize: 14, fontWeight: '900', letterSpacing: 2.4 },
  heading: { marginBottom: 24 },
  eyebrow: { color: colors.green, fontSize: 10, fontWeight: '800', letterSpacing: 1.3, marginBottom: 9 },
  title: { color: colors.ink, fontSize: 29, fontWeight: '800', letterSpacing: -0.7 },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 8 },
  card: { backgroundColor: colors.surface, borderRadius: 24, padding: 19, ...shadow },
  field: { marginBottom: 16 },
  label: { color: colors.ink, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  input: { height: 49, borderRadius: 13, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 14, color: colors.ink, fontSize: 14, backgroundColor: '#FFFEFC' },
  passwordInputWrap: { minHeight: 49, borderRadius: 13, borderWidth: 1, borderColor: colors.line, paddingLeft: 14, paddingRight: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFEFC' },
  passwordInput: { flex: 1, color: colors.ink, fontSize: 14, paddingVertical: 12 },
  passwordToggle: { paddingVertical: 8, paddingLeft: 10 },
  passwordToggleText: { color: colors.green, fontSize: 11, fontWeight: '800' },
  error: { color: '#B43B35', fontSize: 12, lineHeight: 18, marginBottom: 14 },
  submitButton: { minHeight: 51, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.green, marginTop: 2 },
  submitPressed: { opacity: 0.88 },
  submitDisabled: { opacity: 0.65 },
  submitText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 5, marginTop: 22 },
  switchText: { color: colors.muted, fontSize: 12 },
  switchLink: { color: colors.green, fontSize: 12, fontWeight: '800' },
});
