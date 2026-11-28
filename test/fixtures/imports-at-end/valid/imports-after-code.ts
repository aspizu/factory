"use client"

let readFs = () => import("node:fs")
let basename = path.basename

export {basename, readFs, type ParsedPath}

import * as fs from "node:fs"
import type {ParsedPath} from "node:path"
import path from "node:path"

export import Stats = fs.Stats

// Trailing comments are allowed.
