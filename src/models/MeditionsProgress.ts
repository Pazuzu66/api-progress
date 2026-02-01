import {Types, Schema, model} from 'mongoose';

export interface IMeditionsProgress {
  user: Types.ObjectId;
  date: Date;
  weight: number;
  bmi: number;
  diagnosis: string;
  fat_percentage: number;
  fat_kg: number;
  muscular_percentage: number;
  muscular_kg: number;
  visceral_fat: number;
  metabolic_age: number;
  waist: number;
  hip: number;
  abdomen: number;
  basal_metabolic: number;
}

export interface IMeditionsProgressDocument
  extends IMeditionsProgress, Document {
}

const MeditionsProgress = new Schema<IMeditionsProgressDocument>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El usuario --> Id es obligatorio']
  },
  date: {
    type: Date,
    default: Date.now(),
    required: [true, 'La fecha es Obligatoria'],
  },
  weight: {
    type: Number,
    default: 0,
    required: [true, 'El peso es obligatorio']
  },
  bmi: {
    type: Number,
    default: 0,
    required: [true, 'El IMC es obligatorio'],
  },
  diagnosis: {
    type: String,
    default: '',
    required: [true, 'El diagnostico es obligatorio']
  },
  fat_percentage: {
    type: Number,
    default: 0,
    required: [true, 'El porcentaje de grasa es obligatorio']
  },
  fat_kg: {
    type: Number,
    default: 0,
    required: [true, 'Los kg de grasa son obligatorio']
  },
  muscular_percentage: {
    type: Number,
    default: 0,
    required: [true, 'El porcentaje de Masa Muscular es obligatorio']
  },
  muscular_kg: {
    type: Number,
    default: 0,
    required: [true, 'Los kg de musculo son obligatorio']
  },
  visceral_fat: {
    type: Number,
    default: 0,
    required: [true, 'El número de grasa visceral es obligatorio']
  },
  metabolic_age: {
    type: Number,
    default: 0,
  },
  waist: {
    type: Number,
    default: 0,
  },
  hip: {
    type: Number,
    default: 0,
  },
  abdomen: {
    type: Number,
    default: 0,
  },
  basal_metabolic: {
    type: Number,
    default: 0,
    required: [true, 'Las calorias de metabolismo basal son obligatorias']
  },

});
MeditionsProgress.methods.toJSON = function () {
  const {_id, __v, ...meditions} = this.toObject();
  return {
    uid: _id,
    ...meditions
  };
};

module.exports = model('MeditionsProgress', MeditionsProgress);
