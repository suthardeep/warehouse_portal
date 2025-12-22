export const apiPaths = {
  auth: {
    login: "warehouse/auth/login",
    profile: "warehouse/auth/profile",
    verifyTokens: "auth/verify-tokens",
    logout: "auth/logout",

    sendOtp:"auth/send-otp" ,
    verifyOtp:"auth/verify-otp"
  },



  dashboard: "dashboard",
  careers: "career",
  events: "events",
  highlight: "highlight",
  upload: "upload" ,


   subAdmins: {
    create: "warehouse/staff",
    getAll: "warehouse/staff", 
    getById: "warehouse/staff",
    updateById: "warehouse/staff",
    deleteById: "warehouse/staff"
  },

  roles:{
    create:"warehouse/roles" ,
    getAll:"warehouse/roles" ,
    getById:"warehouse/roles" ,
    updateById:"warehouse/roles",
    deleteById:"warehouse/roles"
  },


    media:{
    upload: "media/upload",
    bulkUpload: "media/bulk-upload",
    vendorList: "media/my-list",
    vendorFolders: "media/my-groups",
    list: "media/my-list",
    folders: "media/my-groups",
    deleteMany: "media/delete",
    changeFolder: "media/change-folder",
    fetchByid: "media",
    delete: "media"
  },




} as const;

