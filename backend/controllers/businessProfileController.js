import BusinessProfile from "../models/businessProfileModel.js";

function getBaseUrl(req) {
  if (process.env.BACKEND_URL) {
    return process.env.BACKEND_URL.replace(/\/+$/, "");
  }
  const host = req?.get?.("host");
  if (host) {
    return `${req.protocol || "http"}://${host}`;
  }
  return "http://localhost:4000";
}

function fileToUrl(file, baseUrl) {
  if (!file) return null;
  if (file.buffer) {
    const mime = file.mimetype || "image/png";
    return `data:${mime};base64,${file.buffer.toString("base64")}`;
  }
  if (file.filename) {
    return `${baseUrl}/uploads/${file.filename}`;
  }
  return null;
}

// file to url

function uploadedFilesToUrls(req) {
  const urls = {};
  if (!req.files) return urls;

  const baseUrl = getBaseUrl(req);
  const logoArr = req.files.logoName || req.files.logo || [];
  const stampArr = req.files.stampName || req.files.stamp || [];
  const sigArr = req.files.signatureNameMeta || req.files.signature || [];

  const logoUrl = fileToUrl(logoArr[0], baseUrl);
  const stampUrl = fileToUrl(stampArr[0], baseUrl);
  const signatureUrl = fileToUrl(sigArr[0], baseUrl);

  if (logoUrl) urls.logoUrl = logoUrl;
  if (stampUrl) urls.stampUrl = stampUrl;
  if (signatureUrl) urls.signatureUrl = signatureUrl;

  return urls;
}

// create a business profile
export async function createBusinessProfile(req,res) {
    try {
       const userId = req.userId;

       if(!userId){
        return res.status(401).json({
          success:false,
          message: "Authentication required" 
        })
       }

       const body = req.body || {};
        const fileUrls = uploadedFilesToUrls(req);

            const profile = new BusinessProfile({
      owner: userId,
      businessName: body.businessName || "ABC Solutions",
      email: body.email || "",
      address: body.address || "",
      phone: body.phone || "",
      taxId: body.taxId || body.gst || "", // Support legacy GST field
      logoUrl: fileUrls.logoUrl || body.logoUrl || null,
      stampUrl: fileUrls.stampUrl || body.stampUrl || null,
      signatureUrl: fileUrls.signatureUrl || body.signatureUrl || null,
      signatureOwnerName: body.signatureOwnerName || "",
      signatureOwnerTitle: body.signatureOwnerTitle || "",
      defaultTaxPercent:
        body.defaultTaxPercent !== undefined ? Number(body.defaultTaxPercent) : 0,
    });

    const saved = await profile.save();
    return res.status(201).json({
        success: true,
        data: saved,
        message: "Business Profile Created"
    })

    } 
    
    catch (err) {
      console.error("CreateBusiness Profile error:", err);
        return res.status(500).json({
            success:false,
            message: "Server Error"
        })
    }
}

// to update business profile
export async function updateBusinessProfile(req,res){
   try {
     const userId = req.userId;

     if(!userId){
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
     }

     const {id} = req.params;
     const body = req.body || {};
     const fileUrls = uploadedFilesToUrls(req);

      const existing = await BusinessProfile.findById(id);
      if(!existing) return res.status(404).json({
        success:false.valueOf,
        message: "Business profile not found"
      })

      if(existing.owner.toString() !== userId){
         return res.status(403).json({
            success:false,
            message: "Forbidden: Not your profile."
         })
      }
      const update = {};
      if (body.businessName !== undefined) update.businessName = body.businessName;
    if (body.email !== undefined) update.email = body.email;
    if (body.address !== undefined) update.address = body.address;
    if (body.phone !== undefined) update.phone = body.phone;
    if (body.taxId !== undefined) update.taxId = body.taxId;
    else if (body.gst !== undefined) update.taxId = body.gst; // Support legacy GST field

    if (fileUrls.logoUrl) update.logoUrl = fileUrls.logoUrl;
    else if (body.logoUrl !== undefined) update.logoUrl = body.logoUrl;

    if (fileUrls.stampUrl) update.stampUrl = fileUrls.stampUrl;
    else if (body.stampUrl !== undefined) update.stampUrl = body.stampUrl;

    if (fileUrls.signatureUrl) update.signatureUrl = fileUrls.signatureUrl;
    else if (body.signatureUrl !== undefined) update.signatureUrl = body.signatureUrl;

    if (body.signatureOwnerName !== undefined) update.signatureOwnerName = body.signatureOwnerName;
    if (body.signatureOwnerTitle !== undefined) update.signatureOwnerTitle = body.signatureOwnerTitle;
    if (body.defaultTaxPercent !== undefined) update.defaultTaxPercent = Number(body.defaultTaxPercent);

    const updated = await BusinessProfile.findByIdAndUpdate(id,update,{
   new: true,
   runValidators:true
    });

    return res.status(200).json({
        success: true,
        data: updated,
        message: "Profile updated"
    })

   } 
   
   catch (err) {
      console.error("UpdateBusiness Profile error:", err);
        return res.status(500).json({
            success:false,
            message: "Server Error"
        })
    } 
}

// to get mybusiness profile
export async function getMyBusinessProfile(req,res){
    try {
          const userId = req.userId;

     if(!userId){
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
     }
        const profile = await BusinessProfile.findOne({owner: userId}).lean();
        if(!profile){
             return res.status(204).json({
            success: false,
            message: "No profile found"
        })
        }
         return res.status(200).json({
            success: true,
            data: profile
        });


    } 
    
     catch (err) {
      console.error("GetMyBusiness Profile error:", err);
        return res.status(500).json({
            success:false,
            message: "Server Error"
        })
    } 
}

// DELETE /api/businessProfile/:id
export async function deleteBusinessProfile(req, res) {
  try {
    const userId = req.userId;
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const existing = await BusinessProfile.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Business profile not found",
      });
    }

    if (existing.owner.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Not your business profile",
      });
    }

    await BusinessProfile.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "Business profile deleted",
    });
  } catch (err) {
    console.error("DeleteBusinessProfile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}