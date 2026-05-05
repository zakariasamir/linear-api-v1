import mongoose from "mongoose";
import aggregatePaginate from "mongoose-aggregate-paginate-v2";
import mongooseLeanVirtuals from "mongoose-lean-virtuals";
import mongoosePaginate from "mongoose-paginate-v2";

const attachmentSchema = new mongoose.Schema(
  {
    issueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Issue",
      required: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
    },
    size: {
      type: Number,
    },
    source: {
      type: String,
      enum: ["upload", "github", "figma", "notion", "loom"],
      default: "upload",
    },
  },
  {
    timestamps: true,
  },
);

attachmentSchema.plugin(mongoosePaginate);
attachmentSchema.plugin(aggregatePaginate);
attachmentSchema.plugin(mongooseLeanVirtuals);

const Attachment = mongoose.model("Attachment", attachmentSchema);

export default Attachment;
