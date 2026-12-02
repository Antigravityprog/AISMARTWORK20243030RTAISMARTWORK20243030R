/**
 * Storage & Authentication Integration Boundary (Phase 4 Preparation)
 *
 * IMPORTANT SECURITY CONTRACT:
 * - Static React + Vite frontends do NOT provide persistent online storage by themselves.
 * - Never embed Supabase service_role keys or secret tokens in frontend code.
 * - Never fake authentication in client-side state.
 * - Real online uploads, private file access control, and persistent metadata require:
 *     1. Supabase Auth (authenticated admin session)
 *     2. Supabase Storage buckets with Row-Level Security (RLS) policies
 *     3. Metadata table with public-read RLS (`visibility = 'public'`) and admin-write RLS
 */

export function getSupabaseEnvStatus() {
  const url = import.meta.env?.VITE_SUPABASE_URL || '';
  const anonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || '';
  const configured = Boolean(url && anonKey);

  return {
    configured,
    mode: configured ? 'supabase-boundary-ready' : 'local-draft-preview-only',
    hasUrl: Boolean(url),
    hasAnonKey: Boolean(anonKey)
  };
}

/**
 * Local non-persistent draft adapter for Admin UI testing.
 * Uploaded files live only as browser ObjectURLs in the current tab session.
 */
export const LocalDraftStorageBoundary = {
  mode: 'local-draft-preview',
  isPersistentOnline: false,

  createLocalDraftFile(file) {
    if (!file) return null;
    const objectUrl = URL.createObjectURL(file);
    return {
      url: objectUrl,
      filename: file.name,
      sizeBytes: file.size,
      isLocalObjectUrl: true
    };
  },

  revokeLocalDraftUrl(url) {
    if (typeof url === 'string' && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }
};

/**
 * Future Supabase Storage & Auth Boundary Stub (M2+ Implementation Target).
 * Intentionally throws explicit unconfigured notice rather than faking remote persistence.
 */
export const SupabaseStorageBoundary = {
  mode: 'supabase-stub',
  isPersistentOnline: true,

  async getSession() {
    const status = getSupabaseEnvStatus();
    if (!status.configured) {
      return {
        authenticated: false,
        reason: 'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not configured.'
      };
    }
    return {
      authenticated: false,
      reason: 'Supabase SDK adapter not yet wired (planned for M2).'
    };
  },

  async uploadFile() {
    throw new Error(
      'Online storage is not active in M1 static build. Connect authenticated Supabase Storage in M2.'
    );
  }
};
