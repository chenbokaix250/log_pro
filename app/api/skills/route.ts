// app/api/skills/route.ts
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { StoredSkill, SkillsStorage } from '@/lib/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const SKILLS_FILE = path.join(DATA_DIR, 'skills.json');

async function initSkillsFile(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(SKILLS_FILE);
    } catch {
      await fs.writeFile(SKILLS_FILE, JSON.stringify({ skills: [] }, null, 2));
    }
  } catch (error) {
    console.error('Failed to init skills file:', error);
  }
}

export async function GET() {
  try {
    await initSkillsFile();
    const data: SkillsStorage = JSON.parse(await fs.readFile(SKILLS_FILE, 'utf-8'));
    return NextResponse.json({ success: true, skills: data.skills });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to load skills' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await initSkillsFile();
    const body = await request.json();

    if (!body.name || !body.promptTemplate) {
      return NextResponse.json(
        { success: false, error: 'name and promptTemplate required' },
        { status: 400 }
      );
    }

    const newSkill: StoredSkill = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type: 'custom',
      name: body.name,
      keywords: body.keywords || [],
      regex: body.regex || undefined,
      promptTemplate: body.promptTemplate,
      outputFormat: body.outputFormat || 'detail',
      enabled: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const data: SkillsStorage = JSON.parse(await fs.readFile(SKILLS_FILE, 'utf-8'));
    data.skills.push(newSkill);
    await fs.writeFile(SKILLS_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true, skill: newSkill });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create skill' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await initSkillsFile();
    const body = await request.json();
    const { id, skill } = body as { id: string; skill: StoredSkill };

    if (!id || !skill) {
      return NextResponse.json(
        { success: false, error: 'id and skill required' },
        { status: 400 }
      );
    }

    const data: SkillsStorage = JSON.parse(await fs.readFile(SKILLS_FILE, 'utf-8'));
    const index = data.skills.findIndex(s => s.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, error: 'Skill not found' }, { status: 404 });
    }

    data.skills[index] = {
      ...skill,
      updatedAt: new Date().toISOString(),
    };
    await fs.writeFile(SKILLS_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update skill' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await initSkillsFile();
    const body = await request.json();
    const { id } = body as { id: string };

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'id required' },
        { status: 400 }
      );
    }

    const data: SkillsStorage = JSON.parse(await fs.readFile(SKILLS_FILE, 'utf-8'));
    data.skills = data.skills.filter(s => s.id !== id);
    await fs.writeFile(SKILLS_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete skill' },
      { status: 500 }
    );
  }
}