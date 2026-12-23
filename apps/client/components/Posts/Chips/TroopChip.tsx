import React from 'react'
import { TroopItem } from '~/src/api/strapiTypes'
import { Chip } from '@mui/material'

interface TroopChipProps {
    troop: TroopItem
}

export const TroopChip: React.FC<TroopChipProps> = ({ troop }) => {
  return (
    <Chip sx={{ backgroundColor: troop.attributes?.color ?? 'primary', color: 'white' }} label={troop.attributes?.name.toLowerCase()} />
  )
}
