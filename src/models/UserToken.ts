import {Schema, model, Types} from 'mongoose';

export interface IUserToken {
  user: Types.ObjectId;
  username: string;
  token: string;
}

export interface IUserTokenDocument extends IUserToken, Document {
}

const UserTokenSchema = new Schema<IUserTokenDocument>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  username: {
    type: String,
    unique: true,
    required: true
  },
  token: {
    type: String,
    default: '',
  }
});

UserTokenSchema.methods.toJSON = function () {
  const {__v, _id, ...user_token} = this.toObject();
  return {
    uid: _id.toString(),
    ...user_token,
  };
};

module.exports = model('User_Token', UserTokenSchema);
