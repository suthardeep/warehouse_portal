export const apiPaths = {
  auth: {
    login: "auth/login",
    profile: "vendor/profile", // Profile endpoint for auth validation
    verifyTokens: "auth/verify-tokens",
    logout: "auth/logout",

    sendOtp:"auth/send-otp" ,
    verifyOtp:"auth/verify-otp"
  },


onboarding:{
  businessDetails:"vendor/business-details" ,
  brandDetails:"vendor/brand-details" ,
  bankDetails:"vendor/bank-details" ,
  submitVerification:"vendor/submit-verification"
} ,
  dashboard: "dashboard",
  careers: "career",
  events: "events",
  highlight: "highlight",
  upload: "upload" ,


   subAdmins: {
    create: "admin/sub-admins",
    getAll: "admin/sub-admins", 
    getById: "admin/sub-admins",
    updateById: "admin/sub-admins",
    deleteById: "admin/sub-admins"
  },

  roles:{
    create:"roles" ,
    getAll:"roles" ,
    getById:"roles" ,
    updateById:"roles",
    deleteById:"roles"
  },


    media:{
    upload: "media/upload",
    bulkUpload: "media/bulk-upload",
    vendorList: "media/list",
    vendorFolders: "media/groups",
    list: "media/list",
    folders: "media/groups",
    deleteMany: "media/delete",
    changeFolder: "media/change-folder",
    fetchByid: "media",
    delete: "media"
  },




} as const;

