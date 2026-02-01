import {Schema, model, Document, Types} from 'mongoose';

interface IUser {
  name: string;
  surname: string;
  age: number;
  gender: string;
  phone?: string;
  username: string;
  password: string;
  state: boolean;
  role: Types.ObjectId;
}

export interface IUserDocument extends IUser, Document {
  toJSON(): Omit<IUser, 'password' | 'state' | 'role'> & { uid: string };
}

const UserSchema = new Schema<IUserDocument>({
  name: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
  },
  surname: {
    type: String,
    required: [true, 'Los apellidos son obligatorios'],
  },
  age: {
    type: Number,
    required: [true, 'La edad es obligatoria'],
  },
  gender: {
    type: String,
    required: [true, 'El genero es obligatorio'],
  },
  phone: {
    type: String,
  },
  username: {
    type: String,
    required: [true, 'El usuario es obligatorio'],
    unique: true,
  },
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
  },
  state: {
    type: Boolean,
    default: true
  },
  role: {
    type: Schema.Types.ObjectId,
    ref: 'Role',
    default: new Types.ObjectId('61f5e9a2b1dcb81229f73c8c')
  }
});

UserSchema.methods.toJSON = function () {
  const {__v, _id, password, role, state, ...user} = this.toObject();
  return {
    uid: _id.toString(),
    ...user
  };
};


export const UserModel = model<IUserDocument>('User', UserSchema);