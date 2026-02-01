import {Schema, model, Document, Model} from 'mongoose';

interface IRole {
  role: string;
  state: boolean;
}

export interface IRoleDocument extends IRole, Document {
}

const RoleSchema = new Schema<IRoleDocument>({
  role: {
    type: String,
    required: [true, 'El rol es obligatorio'],
    unique: true,
  },
  state: {
    type: Boolean,
    default: true
  },
});

RoleSchema.methods.toJSON = function () {
  const {__v, _id, state, ...roleObject} = this.toObject();
  return {
    uid: _id.toString(),
    ...roleObject
  };
};

export const RoleModel = model<IRoleDocument>('Role', RoleSchema);
