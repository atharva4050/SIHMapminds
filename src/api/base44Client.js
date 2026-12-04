export const db = {
  auth: {
    isAuthenticated: async () => true,
    me: async () => ({
      id: "usr_officer_sih",
      name: "Dr. A. K. Sharma",
      email: "officer.sharma@cadastre.gov.in",
      role: "Chief Cadastral Surveyor",
      badge: "SIH-GEOAI-2026",
    }),
    loginViaEmailPassword: async (email, password) => {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("base44_access_token", "demo_token_sih_2026");
      }
      return { success: true, token: "demo_token_sih_2026" };
    },
    loginWithProvider: (provider, returnTo) => {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("base44_access_token", "demo_token_sih_2026");
        window.location.href = returnTo || "/dashboard";
      }
    },
    redirectToLogin: (returnTo) => {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    },
    logout: async () => {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("base44_access_token");
        window.localStorage.removeItem("token");
      }
    },
  },
  app: {
    getPublicSettings: async () => ({ id: "parcelai-app", name: "ParcelAI" }),
  },
  entities: new Proxy({}, {
    get: () => ({
      filter: async () => [],
      get: async () => null,
      create: async () => ({}),
      update: async () => ({}),
      delete: async () => ({}),
      list: async () => [],
    })
  }),
  integrations: {
    Core: {
      UploadFile: async () => ({ file_url: '' })
    }
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.__B44_DB__ = globalThis.__B44_DB__ || db;
}

export const base44 = db;
export default db;